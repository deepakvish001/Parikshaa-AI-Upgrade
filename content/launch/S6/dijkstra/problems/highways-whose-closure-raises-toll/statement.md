**Find every highway whose closure, on its own, raises the least total toll from city `1` to city `n`.** A closure that leaves no route at all also counts.

- All highways are two-way, numbered `1` to `m` in the order given.
- Trucks always use a route with the **least total toll**. Only one highway is closed at a time.

Write `criticalHighways(n, highways)` (in Python and C: `critical_highways`), where each highway is `(u, v, toll)`. It returns the numbers of those highways in increasing order, or an empty list.
