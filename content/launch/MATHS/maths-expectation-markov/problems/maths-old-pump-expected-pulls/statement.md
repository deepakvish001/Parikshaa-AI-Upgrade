Harpreet starts the diesel pump on her farm by pulling a rope. Pull number `i` starts the engine with chance `a[i]` percent, for `i = 1, ..., n`. The engine warms up and cools down, so these chances may go up and down. **From pull `n` onwards the chance stays `a[n]` percent for ever.** Each pull is independent of the others. She stops as soon as the engine starts.

The **expected value** of the number of pulls is its long-run average: the sum of k × P(the engine starts exactly on pull k) over all `k = 1, 2, 3, ...`.

**Find the expected number of pulls, modulo `998244353`.**

The answer is a fraction `p / q`. Print the number `p × q⁻¹ mod 998244353`, where `q⁻¹` is the number with `q × q⁻¹ ≡ 1 (mod 998244353)`.

Write the function `expectedPulls(n, a)` (in Python and C: `expected_pulls`) that returns this number.
