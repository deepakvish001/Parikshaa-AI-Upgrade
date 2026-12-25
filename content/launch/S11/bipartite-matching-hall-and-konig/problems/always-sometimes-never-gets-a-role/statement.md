A film shoot has `n` actors and `m` roles. You are given `k` pairs `(x, y)`: actor `x` can play role `y`.

A **casting** gives some roles to actors: each role goes to at most one actor, each actor plays at most one role, and only listed pairs are used. A casting is **full** if no other casting fills more roles.

The director will pick one of the full castings, but nobody knows which. **For every actor and every role, find whether it is used in all full castings (`A`), in some but not all of them (`S`), or in none (`N`).**

Write the function `castingChances(n, m, pairs)` (in Python and C: `casting_chances`) that returns two strings: one of length `n` for the actors and one of length `m` for the roles.
