**Find the number of home airports and the number of different loops.**

- There are `n` airports. A crew landing at airport `i` always flies next to airport `nxt[i]`, which may be `i` itself.
- An airport is a **home airport** if a crew that starts there lands there again after one or more flights.
- A **loop** is the set of airports such a crew visits before it is back.

Write `returnLoops(n, nxt)` (in Python and C: `return_loops`) that returns these two numbers.
