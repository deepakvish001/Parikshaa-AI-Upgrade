**Find the total brightness of the `n` pairs made by the rule below.**

There are `n` red diyas and `n` green diyas. Red diya `i` has a code `r_i`, and green diya `j` has a code `g_j`. A red and a green diya placed together glow with brightness `r_i XOR g_j`.

The rule: from all diyas still free, take the red one and the green one that glow the brightest together. Place them as a pair and remove both. Repeat until no diya is left.

The rule may not give the largest total that is possible. You must follow the rule.

Write the function `pairTotal(n, red, green)` (in Python and C: `pair_total`) that returns this total.
