There are `n` bells and two recipes each. With recipe `1`, bell `i` rings at pitch `x[i]`; with recipe `2`, at pitch `y[i]`. Exactly one recipe is picked for every bell.

There are `m` rules. A rule `i s j t` says: recipe `s` for bell `i` may **not** be used together with recipe `t` for bell `j`. A rule may name the same bell twice; with `i = j` and `s = t` it forbids that recipe completely.

The **spread** of a set is its highest pitch minus its lowest pitch.

**Find the smallest spread of a set that breaks no rule.** If no choice of recipes satisfies all the rules, the answer is `-1`.

Write the function `narrowestSet(x, y, rules)` (in Python and C: `narrowest_set`) that returns this number.
