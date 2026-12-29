// The society's payments, oldest first. Amounts come in rupees and are kept in paise.
export const payments = [];

export function keep({ flat, amount }, by) {
  payments.push({ flat, paise: Math.round(amount * 100), by });
}
