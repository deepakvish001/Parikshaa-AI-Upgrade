**Find the largest trading profit over `n` days within the stock limits, or say that the limits cannot be kept.** The room starts empty. On day `i`:

- Buy at most `a` kilograms for `p` rupees each.
- Sell at most `b` kilograms for `s` rupees each. You may sell what you bought that day.
- At night the stock must be at least `lo` and at most `hi` kilograms. Every kilogram staying that night costs `h` rupees.

Trade whole kilograms only. Stock leaves only by a sale: nothing is thrown away. What is left after the last night is worth nothing, but costs nothing more.

Profit is sales minus purchases minus night costs. It can be negative, because the limits must be kept.

Write `bestProfit(days)` (in Python and C: `best_profit`) that returns the profit, or a sign that it is impossible (each starter says which).
