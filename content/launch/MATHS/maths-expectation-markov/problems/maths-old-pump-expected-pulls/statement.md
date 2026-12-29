Pull number `i` of a rope starts an engine with chance `a[i]` percent, for `i = 1, ..., n`. **From pull `n` onwards the chance stays `a[n]` percent for ever.** Pulls are independent, and you stop as soon as the engine starts. **Find the expected number of pulls, modulo `998244353`.**

The **expected value** is the sum of k × P(the engine starts exactly on pull k) over all `k = 1, 2, 3, ...`.

The answer is a fraction `p / q`. Print `p × q⁻¹ mod 998244353`, where `q⁻¹` is the number with `q × q⁻¹ ≡ 1 (mod 998244353)`.

Write the function `expectedPulls(n, a)` (in Python and C: `expected_pulls`) that returns this number.
