The transport office of Lakshmipur keeps every bus route as a chain of stops. The stops are numbered `1` to `n`. Stop `i` writes down one number, `nxt[i]`: the stop the bus goes to after stop `i`. If `nxt[i]` is `0`, the route ends at stop `i` and the bus goes back to the depot.

A bus starts at stop `s` and follows the arrows. Two things can happen:

- it reaches a stop with `nxt = 0`, and the route ends; or
- it reaches the **ring road**: a loop of stops that leads back into itself, so the bus goes round and round for ever.

The office wants to cut every ring. For a route with a loop it needs two stops:

- the **entry**: the first stop of the loop that the bus reaches;
- the **closer**: the stop on the loop whose arrow points back to the entry. Setting its `nxt` to `0` would turn the route into a plain line.

**For each route, print the entry and the closer, separated by a space. If the route ends at the depot, print `-1`.**

The stops are nodes kept in an array: `nxt[i]` is the `next` of node `i`, and `0` plays the role of `nullptr` / `null`. You may walk the array, or build real nodes with pointers (C++) or references (Java).

Write two functions:

- `loopEntry(nxt, s)` (in Python and C: `loop_entry`) returns the entry, or `-1` if there is no loop;
- `loopCloser(nxt, entry)` (in Python and C: `loop_closer`) returns the closer.

Some facts to keep in mind:

- The loop can start at `s` itself, and a stop can point to itself (a loop of one stop: then the entry and the closer are the same stop).
- Many stops can point to the same stop. Stops that the bus never reaches can point anywhere, even at the entry.
- Try to use only a few variables, not an array of size `n` for marks. This chapter shows how two pointers do it.
