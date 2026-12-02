Take n items, numbered 0 to n − 1. A subset picks some of them. Write a 1 at bit i if item i is picked and a 0 if it is not. The result is a number from 0 to 2^n − 1, the **mask** of the subset. Every subset has exactly 1 mask, and every number in that range is the mask of exactly 1 subset. So there are 2^n subsets.

For 4 items, the mask 13 is `1101` in binary. Read it from the right: bit 0 is 1, bit 1 is 0, bit 2 is 1, bit 3 is 1. So 13 is the subset {0, 2, 3}. The mask 0 is the empty subset, and `(1 << n) - 1`, which is n ones, is the full set.

The everyday operations on a subset become 1 operation on its mask:

| question | on the mask |
|---|---|
| is item i in? | `(m >> i) & 1` |
| add item i | `m \| (1 << i)` |
| remove item i | `m & ~(1 << i)` |
| how many items? | popcount of m |
| union, common part | `a \| b`, `a & b` |
| is a inside b? | `(a & b) == a` |
| the items not in m | `m ^ ((1 << n) - 1)` |

**Visiting every subset** is a single loop: `for (int m = 0; m < (1 << n); m++)`. Inside, look at the bits of m to see which items are in. That inner loop costs n steps, so the whole thing is n · 2^n.

**When is 2^n fast enough?** Count the steps. A judge does about 10^8 to 10^9 simple steps per second.

| n | 2^n | n · 2^n |
|---|---|---|
| 15 | 32768 | about 4.9 · 10^5 |
| 20 | 1048576 | about 2.1 · 10^7 |
| 25 | about 3.4 · 10^7 | about 8.4 · 10^8 |
| 30 | about 1.1 · 10^9 | too many |

So n ≤ 20 is safe even with n steps per mask, and n ≤ 25 works only with 1 or 2 steps per mask. Past that, try-all is too slow. The fix there is meet in the middle, from the next stage. Memory matters too: an `int` table of 2^20 values is 4 MB, and a `long long` table is 8 MB.

**All subset sums in 2^n steps.** Suppose item i weighs w[i], and you want `sum[m]` for every mask. The slow way adds up the bits of every mask. The fast way reuses work. Take the lowest set bit of m, `low = m & -m`, and its index i. Then `m ^ low` is m without item i. It is a smaller number, so its sum is already in the table:

`sum[m] = sum[m ^ low] + w[i]`

That is 1 step per mask, so 2^n steps in all. The index i comes from `__builtin_ctz(m)` in C++ and `Integer.numberOfTrailingZeros(m)` in Java. The dry run in section 9 fills this table by hand for 3 items. The same trick builds any table where a mask is "a smaller mask plus 1 item": the popcount (`cnt[m] = cnt[m & (m - 1)] + 1`), the XOR of the chosen values, or the OR of the chosen masks.

Worked example 1 has 5 parcels that weigh 4, 7, 2, 9 and 5 kg. It builds the 32 sums both ways, checks they agree, and lists the subsets that weigh exactly 16 kg. There are 3: mask 10 = `01010` (7 and 9), mask 19 = `10011` (4, 7 and 5) and mask 28 = `11100` (2, 9 and 5). Way 1 takes 160 steps and way 2 takes 31.
