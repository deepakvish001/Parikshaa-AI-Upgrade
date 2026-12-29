Count the settled blocks of a control tape.

- A cart moves on a straight rail with positions from `0` to `W`. It may start at any whole-number position from `0` to `W`.
- The tape has `n` commands. Command `d` moves the cart by `d` (right if positive, left if negative).
- **If the move would pass `0` or `W`, the cart stops there**, and the next command starts from that end.
- A block is the commands `l, l+1, ..., r`, run in this order.
- A block is **settled** if after it the cart is at the same position, whatever position it started from.

Write the function `countSettled(n, W, d)` (in Python and C: `count_settled`). **Return the number of settled blocks.**
