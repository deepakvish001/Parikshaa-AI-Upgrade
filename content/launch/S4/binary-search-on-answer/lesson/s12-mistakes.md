These are the mistakes that break searches on the answer most often. Each one passes the samples and fails a hidden test.

- **A check that is not monotone.** "The fewest stops is exactly k", "the sum is even", "the best split ends at x": none of these run F...F T...T. Say the "if x works, x + 1 works" sentence out loud. If you cannot, do not search.
- **The wrong direction.** Minimise the maximum is a first true (`hi = mid - 1` on yes). Maximise the minimum is a last true (`lo = mid + 1` on yes). Swapping them returns `lo` or `hi` of the range, or nonsense.
- **`lo` too big.** Starting the scooter search at the average gap, or the tank search at 1 when 0 is possible, cuts the answer out. The search still prints a number, just a wrong one.
- **`hi` too small.** A time search with `hi = max(t[i])` fails when P batches need far longer than 1 batch on the slowest machine. Pick a `hi` that surely works and say why.
- **Forgetting the impossible case.** If even `hi` fails, a first true returns `hi + 1`. If the problem wants -1, test for it.
- **`int` in the check.** 10^5 values of 10^9 sum to 10^14. In C++ the sum, the values and `x` must be `long long`; in Java, `long`. The loop variables `lo`, `hi`, `mid` and `ans` too.
- **An overflowing product or sum, even in 64 bits.** `mid * count`, `x^k`, or a sum of 10^5 values near 10^18. Use the division test before you multiply, and stop the sum as soon as it passes the limit.
- **A wrong greedy in the check.** "Charge at every point where the battery is below half" sounds sensible and uses more stops than needed. Prove the check like any greedy: stays ahead or exchange, then test it against a brute force on small inputs.
- **Sorting inside the check.** The input does not change between probes. Sort once, before the search.
- **Searching on real numbers by habit.** If the answer must be a whole number, search whole numbers. If the problem really has real answers, it says so and gives a precision; that is a different loop, for a later stage.
- **Rounding a division the wrong way.** "How many trips of size x for a load a" is `(a + x - 1) / x`, not `a / x`. A count that is 1 too small makes `ok` say yes too early.

A test plan that catches all of these: n = 1; k = 0 and k as large as allowed; all values equal; 1 huge value among small ones; the answer at `lo` and the answer at `hi`; an impossible case if the problem has one; and values at the limits, so that a 32-bit sum overflows.
