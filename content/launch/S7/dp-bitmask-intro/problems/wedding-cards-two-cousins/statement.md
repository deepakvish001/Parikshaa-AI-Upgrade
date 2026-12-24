Invitation cards must reach `n` houses, numbered `1` to `n`. Two cousins start together from home, point `0`, on two scooters. `t[a][b]` is the time to ride from `a` to `b`; one-way lanes mean it may differ from `t[b][a]`. Each house gets its card from exactly one cousin. A cousin with houses visits them in any order and rides back home. A cousin with no house stays home and takes time `0`.

**Share the houses and choose the routes so that the later of the two return times is as early as possible. Print that time.**

Write the function `laterReturn(n, t)` (in Python and C: `later_return`).
