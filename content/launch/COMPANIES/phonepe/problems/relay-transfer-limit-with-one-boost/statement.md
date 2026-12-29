There are `n` banks, `1` to `n`, and `m` one-way links; link `i` goes from `from[i]` to `to[i]` and carries at most `limit[i]` rupees. **Find the largest amount you can send from bank `1` to bank `n`, and the fewest links of a route that can send that amount.**

- A transfer cannot be split, so **every link on its route must carry the whole amount**.
- The route may use **at most `k` links**.
- You may raise the limit of **one link of your route** by `b` rupees, or not use this boost at all.

If no route of at most `k` links leads from `1` to `n`, the answer is `-1`.

Write the function `largestTransfer(n, k, b, from, to, limit)` (in Python and C: `largest_transfer`) that returns the amount and the number of links.
