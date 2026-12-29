Find the most rectangles that can be stacked, each lower one strictly wider and at least as tall.

There are `n` boards. Board `i` is `w[i]` wide and `h[i]` tall. You place boards one on top of another, in **any order you like**, without turning them. Going **down** the stack, each board must be **strictly wider** than the one just above it and **at least as tall** as it.

**Return the largest number of boards in one stack.**

Write the function `tallestStack(n, w, h)` (in Python and C: `tallest_stack`) that returns this number.
