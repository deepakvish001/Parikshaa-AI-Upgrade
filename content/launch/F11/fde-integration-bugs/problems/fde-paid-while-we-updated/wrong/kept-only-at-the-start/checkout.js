import { box } from "./box.js";
import { openPayment } from "./payment-page.js";

const orders = box("orders-kept.json", []);
const sessions = box("sessions-kept.json", []);
const open = sessions.read();
const last = box("last-number-kept.json", 500);

export function begin(cart) {
  const { session, address } = openPayment(cart.price);
  open.push({ session, cart, no: null });
  sessions.write(open);
  return { session, address };
}

export function paid(session) {
  const known = open.find((one) => one.session === session);
  if (!known) return false;
  if (known.no) return true;
  known.no = last.read() + 1;
  last.write(known.no);
  orders.write([...orders.read(), { no: known.no, ...known.cart }]);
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
