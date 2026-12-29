// One book of payments for each society, oldest first.
const books = new Map();

export function keep(society, { id, flat, amount }) {
  if (!books.has(society)) books.set(society, []);
  books.get(society).push({ id, flat, amount });
}

export const paymentsOf = (society) => books.get(society) ?? [];
