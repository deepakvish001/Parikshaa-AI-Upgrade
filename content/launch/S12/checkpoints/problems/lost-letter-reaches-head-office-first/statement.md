`n` post offices stand in a row, numbered `1` to `n`. A letter has a wrong address, so offices keep passing it around. Office `i` sends it to office `i + 1` with chance `p[i]` percent, and otherwise to office `i - 1`. Every pass is independent.

You get `q` operations:

- `1 i x`: from now on, `p[i]` is `x`;
- `2 l s r` with `l < s < r`: the letter starts at office `s`. It moves until it reaches office `l` or office `r`, and stops there.

**For every operation of type 2, find the chance that the letter reaches office `r` before office `l`.**

The chance is a fraction `a/b`. Print `a · b⁻¹` modulo `998244353`, where `b⁻¹` is the number with `b · b⁻¹ = 1` modulo `998244353`. The tests are such that `b` is never divisible by it.

Write the function `letterChances(p, ops)` (in Python and C: `letter_chances`) that returns one number for every operation of type 2.
