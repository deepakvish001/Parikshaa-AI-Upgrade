**Count the favourite lists for which every child gets a seat and seat `x` is still empty at the end, modulo `1000000007`.**

- A train is one row of `s` seats, numbered `1` to `s` from the engine.
- `c` children have tickets `1` to `c`, and each has one favourite seat. So there are `s^c` favourite lists.
- They get on **one at a time, in ticket order**. A child walks from the engine side to the favourite seat and sits there if it is free.
- If it is taken, the child walks on and sits on the **first free seat after it**. If there is none, the child is left on the platform. Nobody walks back.

Write the function `countLists(s, c, x)` (in Python and C: `count_lists`) that returns this count.
