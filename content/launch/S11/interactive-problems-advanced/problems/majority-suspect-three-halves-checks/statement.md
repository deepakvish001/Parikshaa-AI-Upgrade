There are `n` sealed tips, numbered `1` to `n`. Each names one suspect and cannot be opened. `same(i, j)` returns true if tips `i` and `j` name the same suspect.

A suspect is the **main suspect** if **more than half** of all tips name them.

**Return the number of any one tip that names the main suspect, or -1 if there is no main suspect.** You may call `same` at most `floor(3 * n / 2)` times; one more call ends the program with `Too many questions`.

The program then prints the suspect written in your tip, so every correct tip gives the same output.

Write the function `findTip(n)` (in Python and C: `find_tip`).
