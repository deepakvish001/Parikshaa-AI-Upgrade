A detective has `n` sealed tips, numbered `1` to `n`. Each tip names one suspect, and the detective cannot open them. A machine can only compare two tips: `same(i, j)` returns true if tips `i` and `j` name the same suspect.

A suspect is the **main suspect** if **more than half** of all tips name that suspect.

**Return the number of any one tip that names the main suspect, or -1 if there is no main suspect.** You may call `same` at most `floor(3 * n / 2)` times; one more call ends the program with `Too many questions`.

The program then prints the suspect written in your tip, so every correct tip gives the same output.

Write the function `findTip(n)` (in Python and C: `find_tip`).
