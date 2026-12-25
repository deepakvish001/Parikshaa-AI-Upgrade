Ravi delivers tiffin boxes. Today's `n` orders arrive one by one, and order `i` pays `v[i]` rupees. For each order, **when it arrives**, he takes it or rests.

Ravi has a **tiredness** level, `0` in the morning.

- If he **takes** an order at tiredness `t`, he earns `v[i]` divided by `2^t`, **rounded down**. Then `t` goes up by `1`.
- If he **rests**, he earns nothing and `t` goes down by `1`. It never goes below `0`.

Orders cannot be moved, and a skipped order is gone. **Find the largest total Ravi can earn.**

Write the function `bestEarning(v)` (in Python and C: `best_earning`).
