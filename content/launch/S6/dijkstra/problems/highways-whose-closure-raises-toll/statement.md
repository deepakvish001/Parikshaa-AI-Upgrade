A truck union drives from city `1` to city `n` every day, always by a route with the **least total toll**. A highway may be closed for repair, one highway at a time. Some closures do not matter, because another route is just as cheap. Others force the trucks to pay more.

**Find every highway whose closure, on its own, raises the least total toll from `1` to `n`.** A closure that leaves no route at all also counts. Highways are numbered `1` to `m` in the order they are given. All highways are two-way.

Write the function `criticalHighways(n, highways)` (in Python and C: `critical_highways`), where each highway is `(u, v, toll)`. It returns the numbers of those highways in increasing order, or an empty list.
