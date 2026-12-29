**Find the first and the last dead bed, going forward around the circle.**

- There are `n` beds in a circle, numbered `1` to `n`; bed `1` comes after bed `n`. Each has a call button.
- The buttons of **one unbroken stretch of beds** are dead. The stretch may pass from bed `n` to bed `1`. All other buttons work.
- You know a number `L`: at least `L` buttons in a row are dead, and at least `L` buttons in a row work. You do not know where the stretch is or how long it is.
- `ask(i)` returns true if the button of bed `i` is dead. You may call it at most `ceil(n / L) + 2 · ceil(log2 L)` times. One more call ends the program with `Too many questions`.

Write the function `findDead(n, L, ask)` (in Python and C: `find_dead`; in C call `ask(i)` directly) that returns these two bed numbers.
