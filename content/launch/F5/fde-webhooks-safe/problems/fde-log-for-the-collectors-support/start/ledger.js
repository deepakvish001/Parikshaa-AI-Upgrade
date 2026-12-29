// The society's ledger. It knows its own flats and refuses all others.
const flats = new Set(["A-101", "A-102", "B-204", "B-205", "C-310"]);

export async function keep(event) {
  if (!flats.has(event.flat)) {
    throw new Error(`The ledger has no flat for ${JSON.stringify(event)}`);
  }
}
