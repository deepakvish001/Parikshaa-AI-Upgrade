Vault engineers move an inspection cart on a straight rail. Its positions are the numbers from `0` to `W`. The control tape has `n` commands. Command `d` moves the cart by `d` (right if positive, left if negative). The rail has buffers: **if the move would pass `0` or `W`, the cart stops there**, and the next command starts from that end.

Nobody noted where the cart stands. It can be at any whole-number position from `0` to `W`.

A block of the tape is the commands `l, l+1, ..., r`, run in this order. Call a block **settled** if after it the cart is at the same position, whatever position it started from.

**Count the settled blocks.**

Write the function `countSettled(n, W, d)` (in Python and C: `count_settled`).
