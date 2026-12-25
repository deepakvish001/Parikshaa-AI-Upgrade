A clove trader in Kozhikode has a cold room, which is empty at first. He knows the numbers of the next `n` days. On day `i`:

- He can buy at most `a` kilograms for `p` rupees each.
- He can sell at most `b` kilograms for `s` rupees each. He can sell what he bought on the same day.
- At night, the stock in the room must be at least `lo` and at most `hi` kilograms. He pays `h` rupees for every kilogram that stays in the room that night.

He trades whole kilograms only. Cloves leave the room only by a sale: nothing is thrown away. What is left after the last night is worth nothing, but it costs nothing more.

**Find the largest profit (sales minus purchases minus night costs), or say that the limits cannot be kept.** The profit can be negative, because the trader must keep the limits.

Write the function `bestProfit(days)` (in Python and C: `best_profit`) that returns the profit, or a sign that it is impossible (each starter says which).
