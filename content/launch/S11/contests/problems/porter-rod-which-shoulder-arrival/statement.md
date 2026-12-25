A river port has `n` junctions joined by two-way lanes. The jetty, where iron rods are unloaded, is junction `1`. Every junction can be reached from the jetty.

A porter carries one rod to a smith. He starts at the jetty with the rod on his **left** shoulder. Each time he walks one lane, he moves the rod to the other shoulder at its end. The lanes are crowded, so his route must **never pass the same junction twice**. He may choose any such route, long or short.

**For every junction, find on which shoulder the rod can be when he reaches it.** Write `L` if every possible route ends on the left shoulder, `R` if every route ends on the right shoulder, and `B` if he can arrive either way by choosing the route.

The route to the jetty itself has no lanes, so its letter is `L`.

Write the function `shoulders(n, m, a, b)`: lane `i` joins `a[i]` and `b[i]`. It returns a string of `n` letters for junctions `1` to `n`.
