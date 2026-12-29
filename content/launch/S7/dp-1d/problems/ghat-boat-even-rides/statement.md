Go from ghat `0` to ghat `n` in an even number of rides, with the smallest total fee.

- One ride takes you forward by at least `1` and at most `k` ghats.
- Each time you get down at ghat `i`, you pay `fee[i]`.
- **The number of rides must be even.**
- You must finish exactly at ghat `n`, and you never go back.

**Return the smallest total fee. If ghat `n` cannot be reached in an even number of rides, the answer is `-1`.**

Write the function `cheapestBoat(fee, k)` (in Python and C: `cheapest_boat`), where `fee` holds the fees of ghats `1` to `n`, that returns this total.
