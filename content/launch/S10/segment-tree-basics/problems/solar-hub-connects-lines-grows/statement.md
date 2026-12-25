There are `n` village lines, and line `i` has a load `d[i]`. A solar hub starts with a capacity `s`.

The hub may connect a line that is not yet connected if the load of the line is **at most the hub's present capacity**. Each connected line brings its own rooftop panels, so after connecting it **the capacity grows by `d[i]`**. The hub connects as many lines as it ever can.

You get `q` events, in order:
- `1 i x`: the load of line `i` becomes `x`.
- `2 s 0`: a trial run starts with capacity `s` and no line connected. **Print the final capacity and the number of lines connected.**

A trial changes nothing: the next one starts again with no line connected.

Write the function `hubRuns(load, events)` (in Python and C: `hub_runs`) that returns one pair (capacity, lines) for each event of type 2.
