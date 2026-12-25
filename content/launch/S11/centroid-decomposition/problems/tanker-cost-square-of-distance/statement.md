An orchard's drip network has `n` junctions joined by `n - 1` pipes of equal length, so there is exactly one route between any two junctions. The **distance** between two junctions is the number of pipes on that route.

Some junctions have their emitter line **open**. At the start all are closed. You must handle `q` events:

- `1 v`: flip junction `v`: open it if it is closed, close it if it is open.
- `2 u`: a tank is parked at junction `u`. Filling one open line at distance `d` costs `d²` (long pipes lose pressure very fast). **Find the total cost of all open lines.**

Write the function `filling_costs(n, u, v, type, x)` (in C++, Java and JavaScript: `fillingCosts`). Pipe `i` joins `u[i]` and `v[i]`, and event `j` is `type[j] x[j]`. Return the answers of the type 2 events in order. In C, write them into `out` and return how many there are.
