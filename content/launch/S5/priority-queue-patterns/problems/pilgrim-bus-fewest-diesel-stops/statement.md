Gurpreet drives the yatra bus of a travel agency in Haridwar. Every trip goes along one long road, from km 0 to the temple town at km `D`. The bus starts with `f` litres of diesel in its tank, and it burns **exactly 1 litre per km**. The tank is very big, so it never gets full.

On the road there are `n` diesel pumps. Pump `i` stands at km `x[i]`, and it can give the bus `g[i]` litres. If the bus stops at a pump, Gurpreet takes all `g[i]` litres at once. Stopping costs time, because the pilgrims get down for chai every time. So Gurpreet wants as few stops as possible.

**For each trip, print the fewest pump stops the bus needs to reach km `D`.** If the bus cannot reach km `D` at all, print `-1`.

Some details matter:

- If the tank becomes empty exactly at a pump, the bus has still reached that pump and can fill up there.
- Reaching km `D` with an empty tank is fine.
- If `f` is already at least `D`, the answer is `0`.
- The pumps are given in the order of the road, and two pumps never stand at the same km.

There are `t` trips. Write the function `fewestStops(D, f, x, g)` (in Python and C: `fewest_stops`) that returns the answer for one trip. Trying all the ways to pick the pumps is far too slow: a trip can have up to `10^5` pumps.
