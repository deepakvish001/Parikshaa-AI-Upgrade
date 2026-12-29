import { box } from "./box.js";
import { openPayment } from "./payment-page.js";

const orders = box("orders-kept.json", []);
const sessions = new Map();
let last = 500;

export function begin(cart) {
  const { session, address } = openPayment(cart.price);
  sessions.set(session, { cart, no: null });
  return { session, address };
}

export function paid(session) {
  const known = sessions.get(session);
  if (!known) return false;
  if (known.no) return true;
  last += 1;
  known.no = last;
  orders.write([...orders.read(), { no: last, ...known.cart }]);
  return true;
}

export const allOrders = () => orders.read();

export function withdraw(no) {
  const all = orders.read();
  const rest = all.filter((order) => order.no !== no);
  if (rest.length === all.length) return false;
  orders.write(rest);
  return true;
}
