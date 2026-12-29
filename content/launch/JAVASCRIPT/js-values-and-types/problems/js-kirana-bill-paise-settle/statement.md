**Write `settle(prices, paid)`**, which compares a payment with a bill, **to the paisa**. `prices` is an array of numbers (rupees) and `paid` is a number (rupees). Each has at most two digits after the point. Note that `0.1 + 0.2` is not exactly `0.3` in JavaScript.

Return a string:

- `"EXACT"` when `paid` equals the bill;
- `"CHANGE x"` when `paid` is more, where `x` is the money to give back;
- `"SHORT x"` when `paid` is less, where `x` is the money still due.

`x` is always written with exactly two digits after the point, such as `3.50` or `0.05`.

The program around your function reads several bills, such as with prices `0.10` or `249.75`, and prints one answer a bill.
