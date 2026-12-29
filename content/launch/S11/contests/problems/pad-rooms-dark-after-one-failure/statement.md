`n` rooms are joined by `m` power lines. `k` rooms have their own **generator**. A room has power when it can reach a room with a working generator by power lines (a generator room reaches itself).

A room that **burns out** stops working, along with its generator and all its lines.

**For every room `v`, find how many other rooms have power now but lose it if room `v` burns out.** Each `v` is considered on its own.

Write the function `darkRooms(n, generators, lines)` (in Python and C: `dark_rooms`) that returns the `n` counts.
