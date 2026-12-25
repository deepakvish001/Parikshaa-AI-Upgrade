A signboard painter keeps one long strip of `n` small letters. For an order he takes the part from position `l` to position `r`. Such a banner was meant to be one short block painted again and again, but he may have painted **at most one letter** wrong.

**For each order, find the smallest block length `d`** such that the length of the part is a multiple of `d`, and changing at most one letter of the part makes it `length / d` copies of the same block of `d` letters.

The orders do not change the strip. Write the function `smallestBlocks(s, orders)` (in Python: `smallest_blocks`; in C: `smallest_blocks(s, q, l, r, out)`) that gives the answer for every order.
