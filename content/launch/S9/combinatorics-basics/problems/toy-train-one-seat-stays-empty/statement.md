The toy train at the mela is one long row of `s` seats, numbered `1` to `s` from the engine. `c` children have numbered tickets `1` to `c`, and each child has one favourite seat.

They get on **one at a time, in ticket order**. A child walks from the engine side to the favourite seat. If it is free, the child sits there. If it is taken, the child keeps walking and sits on the **first free seat after it**. If there is none, the child is left on the platform. Nobody walks back.

Each child may like any of the `s` seats, so there are `s^c` favourite lists.

The guard wants seat `x` for himself. **Count the favourite lists for which every child gets a seat and seat `x` is still empty at the end**, modulo `1000000007`.

Write the function `countLists(s, c, x)` (in Python and C: `count_lists`) that returns this count.
