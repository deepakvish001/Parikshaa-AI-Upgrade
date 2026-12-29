Count the ways to climb stairs when **two jumps in a row must never have the same size**. One jump can climb any one of `k` allowed sizes. A way is the list of jump sizes in order.

**Write the function `ways(n, last, sizes, memo)`** that **returns**, modulo `1000003`, the number of ways to climb exactly `n` more steps when the previous jump had size `last`. `last` is `0` before the first jump. When `n` is `0` there is exactly one way: do nothing.

The program asks `q` questions `ways(n, 0, sizes, memo)` and gives every call the **same dict** `memo`, which starts empty. Store answers in it so that no work is done twice.
