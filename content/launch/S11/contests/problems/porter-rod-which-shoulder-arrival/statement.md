`n` junctions are joined by two-way lanes, and every junction can be reached from junction `1` (the jetty).

A porter starts at the jetty with a rod on the **left** shoulder, and moves it to the other shoulder at the end of each lane. The route must **never pass the same junction twice**; any such route may be chosen, long or short.

**For every junction, find on which shoulder the rod can be on arrival.** Write `L` if every possible route ends on the left, `R` if every route ends on the right, and `B` if either can happen by choosing the route. The route to the jetty itself has no lanes, so its letter is `L`.

Write the function `shoulders(n, m, a, b)`: lane `i` joins `a[i]` and `b[i]`. It returns a string of `n` letters for junctions `1` to `n`.
