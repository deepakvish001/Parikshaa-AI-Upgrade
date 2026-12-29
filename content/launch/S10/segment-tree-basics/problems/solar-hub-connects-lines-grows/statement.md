Find the final capacity and the number of lines a hub can connect, starting with capacity `s`.

There are `n` lines, and line `i` has load `d[i]`. The hub may connect a line not yet connected if its load is **at most the hub's present capacity**. After connecting it, **the capacity grows by `d[i]`**. The hub connects as many lines as it ever can.

There are `q` events, in order:
- `1 i x`: the load of line `i` becomes `x`.
- `2 s 0`: a trial starts with capacity `s` and no line connected. **Print the final capacity and the number of lines connected.**

A trial changes nothing: the next one starts again with no line connected.

Write the function `hubRuns(load, events)` (in Python and C: `hub_runs`) that returns one pair (capacity, lines) for each event of type 2.
