A kirana shop bills in rupees with paise, such as `0.10` or `249.75`. A customer pays some amount. The counter must say whether the money is exactly right, how much to give back, or how much is still due. The answer must be right **to the paisa**, even though `0.1 + 0.2` is not exactly `0.3` in JavaScript.

**Write `settle(prices, paid)`.** `prices` is an array of numbers (rupees) and `paid` is a number (rupees). Each has at most two digits after the point. Return a string:

- `"EXACT"` when `paid` equals the bill;
- `"CHANGE x"` when `paid` is more, where `x` is the money to give back;
- `"SHORT x"` when `paid` is less, where `x` is the money still due.

`x` is always written with exactly two digits after the point, such as `3.50` or `0.05`.

The program around your function reads several bills and prints one answer a bill.
