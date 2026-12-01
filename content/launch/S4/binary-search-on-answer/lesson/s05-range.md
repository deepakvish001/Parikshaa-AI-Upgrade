The template finds the answer only if the answer is inside `[lo, hi]`. Choose both ends on purpose, and write 1 line of reason for each.

- **`lo`** is a value that is surely not too big: the smallest value the answer could possibly be. For the scooter that is the **longest gap**: with less, 1 leg is impossible. For the tanks it is 0. For a largest-length question it is often 1, or 0 if "nothing works" is allowed.
- **`hi`** is a value that surely works: for the scooter the **whole road**, which needs 0 stops; for the tanks the distance from the first house to the last; for a time question, the time when even the slowest way is done.
- **The default** is `hi + 1` for a first true and `lo - 1` for a last true. If the problem says "print -1 when it is impossible", check `ok(hi)` first or test the default after the loop.

A range that is too small gives a wrong answer with no warning. A range that is too big costs only a few probes: going from 10^9 to 10^18 adds about 30. So when in doubt, be generous, but **make sure the check survives the big values**.

**Overflow.** That is where most answer searches break.

- **Sums and counts in the check.** 10^5 values of 10^9 add up to 10^14. In C++ use `long long` for the sum and for `x`; in Java use `long`. An `int` stops at 2147483647.
- **Products.** In "is x^k ≤ N?" or "is mid × count ≤ T?" the product of 2 numbers near 10^18 overflows even a 64-bit integer. Test before you multiply: `r > N / x` means `r * x > N`.
- **Cap the sum.** Stop adding as soon as the total passes the limit, and return "no" at once. The running total then never grows much beyond the limit itself.
- **`mid`.** Write `mid = lo + (hi - lo) / 2`. With `hi` near 2 · 10^18, `lo + hi` can reach 4 · 10^18, still inside `long long`, but with `hi` near 9.2 · 10^18 it would not be. And `ans = hi + 1` or `mid + 1` must fit too: keep `hi` below the type's largest value.

Worked example 2 finds the largest x with x^k ≤ N for N up to 10^18. It searches x in `[0, N]`, which is safe: x = 0 always works, and x = N + 1 never does when N ≥ 1. The check multiplies with the cap above, so `powCapped` never overflows. The answer for N = 10^18 and k = 2 is 10^9, found in 60 probes; a tighter `hi` such as 2 · 10^9 would need about 31.
