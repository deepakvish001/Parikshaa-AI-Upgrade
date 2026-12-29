**For each trip, print how many stops a bus moves forward from stop `a` to stop `b`.**

The road is circular with 26 stops named `a` to `z`. The bus only goes **forward**: `a` to `b`, `b` to `c`, and from `z` to `a` again. So if `b` comes before `a`, it goes round past `z`: `y` to `c` is 4 stops and `b` to `a` is 25. If `a` and `b` are the same, print 0.

Write `forwardDistance(a, b)`. It gets the two letters and returns a number from 0 to 25. The surrounding program prints each answer on its own line.
