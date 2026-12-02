Let us run the loop for 3^45 mod M by hand. 45 = 101101 in base 2, so the loop runs 6 times, reading the bits from the lowest: 1, 0, 1, 1, 0, 1.

| loop | b | bit | result | base after squaring |
|---|---|---|---|---|
| start | 45 | | 1 | 3 |
| 1 | 45 | 1 | 1 · 3 = 3 | 9 |
| 2 | 22 | 0 | 3 | 81 |
| 3 | 11 | 1 | 3 · 81 = 243 | 6561 |
| 4 | 5 | 1 | 243 · 6561 = 1594323 | 43046721 |
| 5 | 2 | 0 | 1594323 | 175880701 |
| 6 | 1 | 1 | 1594323 · 175880701 mod M = 644897553 | 767713261 |

3 things to see in the table:

- **result collects the bits read so far.** It is 3^1, 3^1, 3^5, 3^13, 3^13 and finally 3^45: 1, then 1 + 4, then 1 + 4 + 8, then 1 + 4 + 8 + 32. 1594323 is 3^13, and 175880701 is 3^32 mod M.
- **The invariant holds on every row.** At the top of loop 4, result = 243 = 3^5, base = 6561 = 3^8 and b = 5, and 3^5 · (3^8)^5 = 3^45. Check another row the same way.
- **The mod first matters at loop 5.** Up to 3^16 = 43046721 every value is below M. Then 43046721^2 is about 1.85 · 10^15, and `% MOD` brings it down to 175880701. Without the mod, the next squaring would be about 3.4 · 10^30 and overflow. The last squaring (767713261 = 3^64 mod M) is never used. It is wasted, but harmless.

The dry-run program prints 1 line per loop, with result and base before and after. In the player, the cells are the bits of b from the lowest; the bright cell is the bit read in that step. Before you press play, cover the last 2 columns of the table and say what result becomes at each step.
