A cricket league runs a round robin: each of the n teams plays every other team exactly once. Team i brings `a[i]` fans, and the crowd at the match of teams i and j is `a[i] * a[j]`. **Print the total crowd of all the matches, mod 10^9 + 7.**

The input is `n` (`1 ≤ n ≤ 2 · 10^5`), then a line with `n` numbers `a[i]` (`0 ≤ a[i] ≤ 10^9`). Print 1 number. With n = 1 there is no match, so the answer is 0.

Read the clues before you code:

- **"every other team", n up to 2 · 10^5.** A double loop over all pairs is about 2 · 10^10 steps: too slow. Each `a[j]` meets the total of all the teams before it, so 1 pass with a running total is enough.
- **"mod 10^9 + 7", values up to 10^9.** `a[i] * a[j]` passes 2^31 - 1, so use `long long` or `long`. Keep the running total mod 10^9 + 7 too. A running total of 3000 values of 10^9 is 3 · 10^12, and its product with 10^9 passes 2^63 - 1.

For the sample `1 2 3 4` the matches give 2 + 3 + 4 + 6 + 8 + 12 = 35.
