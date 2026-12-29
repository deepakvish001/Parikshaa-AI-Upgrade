Stops are numbered `1` to `n`. The bus goes from stop `i` to stop `nxt[i]`; if `nxt[i]` is `0`, the route ends there. A bus starts at stop `s`. It either reaches a stop with `nxt = 0`, or enters a loop of stops and goes round for ever.

For a route with a loop, find:

- the **entry**: the first stop of the loop that the bus reaches;
- the **closer**: the stop on the loop whose arrow points back to the entry.

**For each route, print the entry and the closer, separated by a space, or `-1` if the route ends.**

The stops are nodes in an array: `nxt[i]` is the `next` of node `i`, and `0` plays the role of `nullptr` / `null`. You may walk the array or build real nodes.

Write two functions:

- `loopEntry(nxt, s)` (in Python and C: `loop_entry`) returns the entry, or `-1` if there is no loop;
- `loopCloser(nxt, entry)` (in Python and C: `loop_closer`) returns the closer.

- The loop can start at `s`, and a stop can point to itself (then entry and closer are the same stop).
- Many stops can point to the same stop. Stops never reached can point anywhere, even at the entry.
- Try to use only a few variables, not an array of size `n`. Two pointers can do it.
