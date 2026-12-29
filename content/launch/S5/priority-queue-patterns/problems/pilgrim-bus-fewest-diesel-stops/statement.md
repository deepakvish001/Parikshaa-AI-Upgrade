A bus goes from km 0 to km `D`. It starts with `f` litres of diesel and burns **exactly 1 litre per km**; the tank never gets full. There are `n` pumps: pump `i` is at km `x[i]` and gives `g[i]` litres. A stop takes all `g[i]` litres at once.

**For each trip, print the fewest pump stops needed to reach km `D`, or `-1` if it cannot.**

- With the tank empty exactly at a pump, the bus has still reached it and can fill up.
- Reaching km `D` with an empty tank is fine.
- If `f` is already at least `D`, the answer is `0`.
- Pumps come in road order, and no two are at the same km.

There are `t` trips. Write the function `fewestStops(D, f, x, g)` (in Python and C: `fewest_stops`) for one trip. A trip can have `10^5` pumps, so trying all ways to pick pumps is far too slow.
