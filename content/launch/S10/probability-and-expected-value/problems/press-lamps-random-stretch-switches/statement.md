The front wall of a printing press has `n` lamps in a row, numbered `1` to `n`. All are off. There are `m` switches. Switch `j` flips every lamp from `left[j]` to `right[j]`: on becomes off, off becomes on.

A power fault presses switches `k` times. Each time, one of the `m` switches is chosen with equal chance, independently of the earlier presses. The same switch can be chosen again.

A **glowing stretch** is a maximal block of neighbouring lamps that are all on. **Find the expected number of glowing stretches after the `k` presses**, modulo `998244353`.

The answer is a fraction `P/Q`. Print `P · Q⁻¹ mod 998244353`, where `Q⁻¹` is the number with `Q · Q⁻¹ = 1` modulo `998244353`.

Write the function `glowingStretches(n, k, left, right)` (in Python and C: `glowing_stretches`).
