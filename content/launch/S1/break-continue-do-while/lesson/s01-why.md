Sometimes a loop knows its answer early: the first divisor of 91 is 7, so why check 8 to 91? Sometimes one round should be skipped, like a broken reading. And sometimes the body must run at least once before any check.

Three small tools handle this: **`break`** (stop the loop now), **`continue`** (skip the rest of this round) and **`do-while`** (body first, check after). With them comes a habit for all of DSA: a **flag variable** that remembers "did we find it?".
