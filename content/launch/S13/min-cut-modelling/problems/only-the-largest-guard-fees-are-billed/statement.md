**Close roads so no route from junction `1` to junction `n` is left, and find the smallest total of barricade costs and billed fees.** There are `m` one-way roads.

Closing road `i` costs `c_i` for barricades. Each closed road also needs a guard with fee `p_i`. Only the `k` **largest** fees among the closed roads are billed; other guards are free. If at most `k` roads are closed, all their fees are billed.

Write `cheapestNight(n, k, roads)` (in Python and C: `cheapest_night`) that returns this total.
