import { printLabel } from "./printer.js";
import { read, write } from "./store.js";

const busy = new Set();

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

export async function note(no, field, by) {
  if (busy.has(no)) return true;
  busy.add(no);
  try {
    return await change(no, field, by);
  } finally {
    busy.delete(no);
  }
}
