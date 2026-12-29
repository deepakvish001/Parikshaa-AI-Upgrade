Batches of rotis wait in a queue, oldest served first. Process `q` commands:

- `+ x`: a batch of `x` joins the back;
- `-`: the oldest batch leaves. Print its size, or `EMPTY`;
- `?`: print the gcd of all batch sizes in the line, or `0` if it is empty.

**Print the answer to every `-` and `?`.**

Walking the whole line for each `?` is too slow. Build a **queue made of two stacks** that also keep gcds, with three functions: `pushBatch(x)` adds at the back; `popBatch()` removes the oldest batch and returns its size, or `-1`; `lineGcd()` returns the gcd of the line, or `0`. In Python and C the names are `push_batch`, `pop_batch` and `line_gcd`.
