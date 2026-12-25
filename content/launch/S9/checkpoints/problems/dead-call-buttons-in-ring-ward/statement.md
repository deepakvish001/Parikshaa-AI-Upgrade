A round hospital ward has `n` beds in a circle, numbered `1` to `n`; bed `1` comes after bed `n`. Each bed has a call button. A cable fault has made the buttons of **one unbroken stretch of beds** dead. The stretch may pass from bed `n` to bed `1`. All other buttons work.

The electrician knows a number `L`: at least `L` buttons in a row are dead, and at least `L` buttons in a row work. He does not know where the stretch is or how long it is.

You may test a button with `ask(i)`. It returns true if the button of bed `i` is dead. You may call it at most `ceil(n / L) + 2 · ceil(log2 L)` times. One more call ends the program with `Too many questions`.

**Find the first and the last dead bed, going forward around the circle.**

Write the function `findDead(n, L, ask)` (in Python and C: `find_dead`; in C call `ask(i)` directly) that returns these two bed numbers.
