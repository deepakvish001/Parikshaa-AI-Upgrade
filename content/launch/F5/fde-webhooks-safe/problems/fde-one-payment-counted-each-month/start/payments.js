// The books of the society, oldest first.
export const payments = [];

export function keep({ id, flat, amount }) {
  payments.push({ id, flat, amount });
}
