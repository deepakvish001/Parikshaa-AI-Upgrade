const orders = [
  { no: 1, gift: "Brass diya", price: 499, paid: 0, by: null },
  { no: 2, gift: "Tea set", price: 1250, paid: 0, by: null },
];

export const find = (no) => orders.find((order) => order.no === no);

export function add({ gift, price }) {
  const order = { no: orders.length + 1, gift, price, paid: 0, by: null };
  orders.push(order);
  return order;
}
