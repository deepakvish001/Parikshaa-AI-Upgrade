In a small temple near the ghats of Varanasi, `n` brass bells hang in one row over the steps. They are numbered by size: bell 1 is the smallest and bell `n` is the biggest. At the evening aarti, Pandit Shivnath walks along the row and rings them in a fixed **pattern**.

He starts at bell `n` and walks **down** the row: he rings bell `n`, then bell `n - 1`, and so on, until he reaches bell 1. Bell 1 is at the end of the row, so he rings it **once** and turns around. Then he walks **back up** and rings bell 2, bell 3, and so on, up to bell `n` again.

So for `n = 3` the bells ring in the order `3 2 1 2 3`. Bell 1 rings only once; every other bell rings twice.

The temple committee wants to print this pattern for many evenings. You get `t` values of `n`.

**For each `n`, print the numbers of the bells in the order they ring, on one line, separated by single spaces.**

When `n = 1` there is only one bell, so the line is just `1`.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
