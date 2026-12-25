A city has `n` crossings and `m` two-way roads. Each road joins two different crossings, and no two roads join the same pair. The roads are numbered from `1` to `m`. In the morning all roads are open and no car stands at any crossing.

`q` events come one after another:

- `1 v x`: the signal at crossing `v` turns green. Along **every open road** at `v`, `x` new cars drive to the crossing at its other end and stop there. Nothing is added at `v` itself.
- `2 u`: the police ask how many cars stand **in total** at the crossings joined to `u` by an open road. The cars at `u` itself are not counted.
- `3 i`: road `i` switches: an open road closes, a closed road opens again.

Cars never leave: when a road closes, the cars that came over it stay where they are. When a road opens, no car moves because of that.

**Answer every question of the police.** Each answer is about the cars and the open roads at that moment.

Write the function `carsAround(n, roads, events)` (in Python and C: `cars_around`) that returns the answers in order.
