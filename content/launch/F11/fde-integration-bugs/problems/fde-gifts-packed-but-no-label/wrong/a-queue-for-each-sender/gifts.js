import { printLabel } from "./printer.js";
import { read, write } from "./store.js";

const lastWork = new Map();

function inTurn(key, work) {
  const before = lastWork.get(key) ?? Promise.resolve();
  const mine = before.then(work, work);
  lastWork.set(key, mine);
  return mine;
}

async function change(no, field, by) {
  const gift = await read(no);
  if (!gift) return false;
  gift[field] = by;
  if (gift.paidBy && gift.packedBy && !gift.label) {
    gift.label = await printLabel(no, gift.to);
  }
  await write(gift);
  return true;
}

export function note(no, field, by) {
  return inTurn(`${field} ${no}`, () => change(no, field, by));
}
