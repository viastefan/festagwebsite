import type { Metadata } from "next";
import { Button } from "../_components/ui/Button";
import { Bento, BentoCell, KeyList } from "../_components/ui/Blocks2";
import { CodeTabs } from "../_components/ui/CodeTabs";
import { Reveal, RevealGroup, RevealItem } from "../_components/ui/Reveal";
import { CtaBand, PageHero, SectionHead } from "../_components/ui/Section";
import { links } from "@/lib/site/links";

/**
 * Aufträge: Leute finden, die mit KI sparsam bauen (2026-12-17).
 * Spiegelt die App (festag-mvp: lib/market/, lib/platform/track-record.ts, lib/platform/ai-efficiency.ts,
 * docs/festag-ai-efficiency.md). Keine erfundenen Zahlen: die Seite beschreibt, wie gerechnet wird, nicht was herauskommt.
 */
export const metadata: Metadata = {
  alternates: { canonical: "/auftraege" },
  title: "Aufträge — Entwickler finden, die mit KI sparsam bauen",
  description:
    "Anfrage veröffentlichen, Angebote vergleichen: nach abgenommener Arbeit, geprüften Belegen und gemeldetem KI-Einsatz je Lieferung. Nie nach Preis allein.",
};

const STEPS = [
  {
    title: "Anfrage veröffentlichen",
    body: "Ein Projekt mit Budget und Wunschstart. Alle in Festag sehen sie, du bleibst Inhaber.",
  },
  {
    title: "Angebote vergleichen",
    body: "Jedes Angebot zeigt, was die Person nachweislich geliefert hat und wie viel KI sie dafür gebraucht hat.",
  },
  {
    title: "Wählen und loslegen",
    body: "Die gewählte Person arbeitet im Projekt mit. Ihr Coding-Agent meldet jeden Schritt und schließt mit Beleg ab.",
  },
];

const RULES: [string, string][] = [
  ["Gemeldet, nicht geschätzt", "Der Coding-Agent meldet beim Abschließen, wie viele Tokens die Aufgabe gekostet hat. Festag schreibt dazu „gemeldet“ und rechnet nichts hinzu."],
  ["Nur mit Abnahme", "Es zählt nur Arbeit, die ein anderer Mensch abgenommen hat. Eigene Abnahmen und der Automatik-Modus zählen nicht."],
  ["Erst ab drei Meldungen", "Ein Mittelwert steht erst, wenn genug da ist. Wer nichts meldet, wird nicht vorgeführt, er bekommt nur keinen Vorsprung."],
  ["Verglichen mit allen", "Mit genug Meldungen auf der Plattform steht dabei, ob jemand weniger, etwa so viel oder mehr als die meisten braucht."],
];

const COMPLETE = `festag_complete_item({
  itemId: "…",
  summary: "Buchungsseite steht, Zahlung läuft über Stripe.",
  prUrl: "https://github.com/…/pull/42",
  aiTokens: 140000,          // aus /cost in Claude Code
  aiModel: "claude-opus-5-5"
})`;

export default function AuftraegePage() {
  return (
    <>
      <PageHero title={<>Leute, die mit KI bauen, ohne Tokens zu verbrennen.</>}>
        <div className="btn-row">
          <Button href={`${links.app}/orchestration?center=market`} size="lg" arrow>
            Anfrage stellen
          </Button>
          <Button href="#rechnung" variant="ghost" size="lg">
            Wie gerechnet wird
          </Button>
        </div>
      </PageHero>

      <section className="section section--flush-top">
        <div className="wrap wrap--wide">
          <SectionHead title="So findest du die Richtigen." />
          <KeyList items={STEPS} />
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap wrap--wide">
          <SectionHead title="Was an jedem Angebot steht." />
          <Bento>
            <BentoCell title="Abgenommene Lieferungen" body="Wie oft andere die Arbeit dieser Person angenommen haben, in wie vielen Projekten, seit wann." />
            <BentoCell title="Geprüfte Belege" body="Ob Pull Request und Live-Adresse wirklich gehalten haben, was gemeldet wurde." />
            <BentoCell title="Ohne Nachbesserung" body="Nacharbeit kostet doppelt, auch an Tokens. Darum zählt, was beim ersten Mal passte." />
            <BentoCell title="KI-Einsatz je Lieferung" body="Wie viele Tokens eine abgenommene Lieferung meist gekostet hat, gemeldet und mit allen in Festag verglichen." span="wide" />
            <BentoCell title="Nie nach Preis allein" body="Erst Beleg, dann sparsamer KI-Einsatz, dann Budget und Fachpassung. Das billigste Angebot ist nicht das beste." span="wide" />
          </Bento>
        </div>
      </section>

      <section className="section section--tight" id="rechnung">
        <div className="wrap wrap--wide">
          <SectionHead title="Wie gerechnet wird." />
          <RevealGroup className="grid-2">
            {RULES.map(([title, body]) => (
              <RevealItem key={title} className="card">
                <h3 className="h4">{title}</h3>
                <p className="body">{body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section section--tight">
        <div className="wrap wrap--wide">
          <SectionHead title="Für die, die bauen." />
          <div className="grid-2">
            <Reveal className="card">
              <h3 className="h4">Sparsame Arbeit wird sichtbar.</h3>
              <p className="body">
                Wer mit gutem Kontext und klaren Schritten arbeitet, braucht weniger Tokens für dieselbe Lieferung. Festag zeigt das am
                Angebot, statt es in einer Rechnung verschwinden zu lassen. Eigene Kunden kosten 0 % Gebühr, über Festag vermittelte 8 %.
              </p>
            </Reveal>
            <Reveal>
              <CodeTabs title="Aufgabe abschließen" tabs={[{ label: "MCP", lang: "ts", code: COMPLETE }]} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title="Finde jemanden, der liefert und dabei rechnet."
        lead="Anfrage in Festag veröffentlichen, Angebote kommen von allen in Festag."
        facts={["Gezählt wird nur Abgenommenes", "Nichts geht ohne Freigabe raus"]}
      />
    </>
  );
}
