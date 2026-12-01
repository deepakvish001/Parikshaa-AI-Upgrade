In the mess of a boys' hostel in Kota, rotis come off the tawa in batches, and every batch waits in a line on the counter until it is served. The oldest batch is always served first. Gupta ji, the mess manager, wants to pack the rotis into plates of equal size, so he keeps asking: **what is the largest plate size that divides every batch now waiting?** That is the greatest common divisor (gcd) of all batch sizes in the line.

There are `q` commands, one per line:

- `+ x`: a new batch of `x` rotis joins the back of the line.
- `-`: the oldest batch is served and leaves. Print its size, or `EMPTY` if the line is empty.
- `?`: print the gcd of all batch sizes in the line, or `0` if the line is empty.

**Run the commands in order and print the answer to every `-` and `?`.**

The line can be long and Gupta ji asks often, so walking the whole line for each `?` is too slow. Build the line as a **queue made of two stacks** that also keep gcds, and write three functions:

- `pushBatch(x)` adds a batch at the back;
- `popBatch()` removes the oldest batch and returns its size, or `-1` if the line is empty;
- `lineGcd()` returns the gcd of the whole line, or `0` if it is empty.

In Python and C the names are `push_batch`, `pop_batch` and `line_gcd`.
