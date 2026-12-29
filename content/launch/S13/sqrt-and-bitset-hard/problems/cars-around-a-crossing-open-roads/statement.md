**Answer each query `2 u`: the total number of cars at crossings joined to `u` by an open road.** A city has `n` crossings and `m` two-way roads, numbered `1` to `m`; no two roads join the same pair. At first all roads are open and there are no cars.

`q` events:

- `1 v x`: along **every open road** at `v`, `x` new cars drive to the other end and stay. Nothing is added at `v`.
- `2 u`: the query; cars at `u` are not counted.
- `3 i`: road `i` switches between open and closed.

Cars never leave: closing or opening a road moves none.

Write `carsAround(n, roads, events)` (in Python and C: `cars_around`) that returns the answers in order.
