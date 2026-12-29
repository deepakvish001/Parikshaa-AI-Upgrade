**Write `async function fetchBill(items, askPrice)`.** `items` is an array of `{ name, qty }`. `askPrice(name)` returns a promise of the price of one piece.

- Ask for **all** the prices first; do not wait for one answer before asking the next question.
- Return an array of line totals (`price * qty`) in the order of `items`, whatever order the answers come in.
- For an empty `items` return an empty array.

The program around your function is written for you. It prints `ask name` when you call `askPrice`, `got name` when that answer arrives, and then the bill.
