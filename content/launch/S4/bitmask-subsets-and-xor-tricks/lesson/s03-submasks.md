A **submask** of m is a mask s that has only bits that m has: `(s & m) == s`. As sets, s is a subset of the subset m. The mask 13 = `1101` has 3 set bits, so it has 2^3 = 8 submasks. Each of the 3 items is either in or out.

You could loop over all 2^n masks and keep those with `(s & m) == s`. That wastes time when m has few bits. The standard loop visits only the submasks, from the biggest down:

`for (int s = m; ; s = (s - 1) & m) { use(s); if (s == 0) break; }`

**Why does `(s - 1) & m` give the next smaller submask?** Subtracting 1 turns the lowest set bit of s into 0 and every bit below it into 1. The AND with m then throws away the bits that m does not have. Think of the bits of m as the only digits of a small counter. `s - 1` counts that small counter down by 1, and the AND removes the junk. For m = 13 the loop gives 13, 12, 9, 8, 5, 4, 1 and 0. In binary: `1101`, `1100`, `1001`, `1000`, `0101`, `0100`, `0001`, `0000`. That is counting down 7, 6, 5, 4, 3, 2, 1, 0 on the 3 bits of m.

**The empty submask needs care.** The loop `for (s = m; s > 0; s = (s - 1) & m)` is shorter but stops before 0, so it visits only 7 of the 8. Sometimes that is what you want, for example when you need non-empty groups. When you need 0 as well, use the form with `break`. Do not write `s >= 0` as the condition: after 0, `(0 - 1) & m` is m again, and the loop never ends.

**Supermasks.** The masks inside n bits that contain m have their own loop: `for (s = m; s < (1 << n); s = (s + 1) | m)`. For m = 5 = `0101` with n = 4 it gives 5, 7, 13 and 15.

**All submasks of all masks cost 3^n.** A common pattern is: for every mask m, for every submask s of m, do something. How many (m, s) pairs are there? Look at 1 item. It is either in s (and so in m), in m but not in s, or not in m. That is 3 choices for each of the n items, so 3^n pairs in all. It is not 2^n · 2^n = 4^n, because s is tied to m.

| n | 3^n | is it fast? |
|---|---|---|
| 12 | 531441 | yes |
| 15 | 14348907 | yes |
| 18 | 387420489 | only with a tiny loop body |
| 20 | 3486784401 | no |

So "all submasks of all masks" is fine up to about n = 15 to 17. For n = 20 it is too slow. That case needs SOS DP, from a later stage.

Worked example 2 lists the submasks of 13, shows that the loop with `s > 0` visits 7 of them, lists the supermasks of 5 in 4 bits, and counts the steps of the double loop for k = 3, 6, 9 and 12 bits. The counts are 27, 729, 19683 and 531441, exactly 3^k each time.
