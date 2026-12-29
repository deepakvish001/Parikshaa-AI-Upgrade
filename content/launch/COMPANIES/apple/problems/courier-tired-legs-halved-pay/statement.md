Choose which orders to take so that the total earning is largest, when taking makes you tired and resting recovers. `n` orders arrive one by one, and order `i` pays `v[i]` rupees. For each, **when it arrives**, you take it or rest.

Your **tiredness** level starts at `0`.

- If you **take** an order at tiredness `t`, you earn `v[i]` divided by `2^t`, **rounded down**. Then `t` goes up by `1`.
- If you **rest**, you earn nothing and `t` goes down by `1`. It never goes below `0`.

Orders cannot be moved, and a skipped order is gone. **Find the largest total you can earn.**

Write the function `bestEarning(v)` (in Python and C: `best_earning`).
