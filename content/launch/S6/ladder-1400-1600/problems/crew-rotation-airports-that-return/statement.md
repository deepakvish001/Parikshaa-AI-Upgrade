A small airline has `n` airports. Its rotation sheet says that a crew landing at airport `i` always flies next to airport `nxt[i]`. It may be `i` itself, which is a local round flight.

An airport is a **home airport** if a crew that starts there and follows the sheet lands there again after one or more flights. A **loop** is the set of airports such a crew visits before it is back.

**Find the number of home airports and the number of different loops.**

Write the function `returnLoops(n, nxt)` (in Python and C: `return_loops`) that returns these two numbers.
