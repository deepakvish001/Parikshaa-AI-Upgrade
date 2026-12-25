A bell caster must cast a set of `n` bells for a temple. For every bell there are two recipes. With recipe `1`, bell `i` rings at pitch `x[i]`; with recipe `2`, it rings at pitch `y[i]`. The caster picks exactly one recipe for every bell.

Some choices clash, because of shared moulds and metal. There are `m` rules. A rule `i s j t` says: you may **not** use recipe `s` for bell `i` together with recipe `t` for bell `j`. A rule may name the same bell twice. With `i = j` and `s = t` it forbids that recipe completely.

The **spread** of a set is the highest pitch in it minus the lowest pitch in it.

**Find the smallest spread of a set that breaks no rule.** If no choice of recipes satisfies all the rules, the answer is `-1`.

Write the function `narrowestSet(x, y, rules)` (in Python and C: `narrowest_set`) that returns this number.
