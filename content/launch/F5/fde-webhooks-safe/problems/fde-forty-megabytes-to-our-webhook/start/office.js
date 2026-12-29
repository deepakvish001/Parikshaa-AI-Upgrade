// What the society's office keeps.
export const payments = [];
export function keep({ id, flat, amount }) {
  payments.push({ id, flat, amount });
}

let flats = [];
export const allFlats = () => flats;

// Takes the whole list, one "flat,owner" a line, in place of the old one. Answers how many flats it holds.
export function setFlats(text) {
  flats = text.split(/\r?\n/).filter((line) => line.trim() !== "").map((line) => line.split(",")[0]);
  return flats.length;
}
