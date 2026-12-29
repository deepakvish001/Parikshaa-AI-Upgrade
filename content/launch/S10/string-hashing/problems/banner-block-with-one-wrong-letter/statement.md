You have a strip of `n` small letters. Each order takes the part from position `l` to position `r`.

**For each order, find the smallest block length `d`** such that:

- the length of the part is a multiple of `d`, and
- changing **at most one letter** of the part makes it `length / d` copies of the same block of `d` letters.

The orders do not change the strip.

Write the function `smallestBlocks(s, orders)` (in Python: `smallest_blocks`; in C: `smallest_blocks(s, q, l, r, out)`) that gives the answer for every order.
