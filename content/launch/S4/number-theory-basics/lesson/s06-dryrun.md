Let us fill the smallest-prime-factor table for N = 24, and then use it to factorize 24. `spf[x] = 0` means no prime has reached x yet. The outer loop runs while `p * p <= 24`, so p = 2, 3 and 4; at p = 5, 5 · 5 = 25 > 24 and it stops.

| step | what happens | cells that change |
|---|---|---|
| p = 2 | 2 is not reached, so it is prime. Start at 2 · 2 = 4 | 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24 get 2 |
| p = 3 | 3 is not reached, prime. Start at 3 · 3 = 9: 9, 12, 15, 18, 21, 24 | only 9, 15 and 21 get 3; 12, 18 and 24 already hold 2 |
| p = 4 | `spf[4]` = 2, not 0, so 4 is not prime | nothing |
| fill | every x still at 0 is prime and takes itself | 2, 3, 5, 7, 11, 13, 17, 19, 23 |
| 24 | `spf[24]` = 2 | 24 / 2 = 12 |
| 12 | `spf[12]` = 2 | 12 / 2 = 6 |
| 6 | `spf[6]` = 2 | 6 / 2 = 3 |
| 3 | `spf[3]` = 3 | 3 / 3 = 1, done: 24 = 2 · 2 · 2 · 3 = 2^3 · 3 |

3 things to see in the table:

- **The `if (spf[j] == 0)` test is what makes it "smallest".** p = 3 visits 12, 18 and 24 but leaves them alone, since 2 got there first. Without the test, `spf[24]` would end as 3, the largest prime factor among those that reached it, and the walk for 24 would go 24, 8, then need `spf[8]`, and print the factors out of order.
- **p = 4 does no work.** It is already marked, so it is not prime. Every multiple of 4 is a multiple of 2 and was handled at p = 2.
- **The walk is short.** 24 needs 4 divisions, 1 per prime factor counted with repeats. No number up to 24 needs more than 4, because 2^5 = 32 > 24.

The dry-run program prints 1 line per value of p, 1 line for the fill, 1 line per division and the factorization at the end. In the player, the cells are `spf[0]` to `spf[24]`; a cell shows `-` while it is still 0. The bright cell is the p of the step, or the x being divided. Before you press play, cover the last column of the table above and say which cells change.
