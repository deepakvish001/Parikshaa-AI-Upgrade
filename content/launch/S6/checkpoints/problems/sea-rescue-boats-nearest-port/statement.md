**For each rescue boat, in the order given, find how many harbours it serves. Also count the harbours that no boat can reach.**

- There are `n` harbours and `m` two-way sea routes. Each route takes one hour.
- Boats are based at `k` different harbours.
- A harbour is served by the boat that can reach it in the **fewest hours**. If several are equally near, the one based at the harbour with the **smallest number** serves it.

Write `portsServed(n, routes, bases)` (in Python and C: `ports_served`) that returns the `k` counts followed by the number of unreachable harbours.
