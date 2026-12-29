Find the expected number of lit stretches after `k` random switch presses.

There are `n` lamps in a row, numbered `1` to `n`, all off. There are `m` switches. Switch `j` flips every lamp from `left[j]` to `right[j]`.

Switches are pressed `k` times. Each time, one of the `m` switches is chosen with equal chance, independently. The same switch can be chosen again.

A **glowing stretch** is a maximal block of neighbouring lamps that are all on.

**Return the expected number of glowing stretches, modulo `998244353`.** The answer is a fraction `P/Q`. Print `P · Q⁻¹ mod 998244353`, where `Q⁻¹` is the number with `Q · Q⁻¹ = 1` modulo `998244353`.

Write the function `glowingStretches(n, k, left, right)` (in Python and C: `glowing_stretches`).
