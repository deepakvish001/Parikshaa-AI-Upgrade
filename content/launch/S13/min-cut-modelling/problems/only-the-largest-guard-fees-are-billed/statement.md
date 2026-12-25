For one night, no vehicle may travel from the stadium at junction `1` to the old bridge at junction `n`. The city has `m` one-way roads. The traffic police close some of them so that no route from junction `1` to junction `n` is left.

Closing road `i` costs `c_i` for barricades. Each closed road also needs a guard with a fee `p_i`. The guard agency bills only the `k` **largest** fees among the closed roads; the other guards are free. If at most `k` roads are closed, all their fees are billed.

**Find the smallest possible total of all barricade costs and all billed fees.**

Write the function `cheapestNight(n, k, roads)` (in Python and C: `cheapest_night`) that returns this total.
