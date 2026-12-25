An old bazaar has `n` corners joined by lanes so that there is exactly one way between any two corners, which makes it a tree. A sign painter has painted one letter on the board at every corner.

A walk from corner `a` to corner `b` follows that only way and reads the boards it passes, `a` and `b` included, in the order they are passed.

**For each question `a b c d`, find how many letters from the start are the same in the walk from `a` to `b` and in the walk from `c` to `d`.**

Write the function `commonReading(n, letters, parent, asks)` (in Python and C: `common_reading`) that returns one number for each question, in order.
