A temple has `n` bells and `n` hooks, both numbered `1` to `n`. Bell `i` usually hangs on hook `i`. For the new year, the bells are hung again so that **every hook holds one bell and no bell is on its own hook**.

An old almanac lists all such orders. An order is written as the bell numbers on hooks `1, 2, ..., n`. The list is sorted like words in a dictionary: compare the first hook where two orders differ, and the smaller bell number comes first.

**Find the order on line `x` of the list** (the first line is line 1). Print `-1` if the list has fewer than `x` lines.

Write the function `xthOrder(n, x)` (in Python and C: `xth_order`) that returns this order, or an empty list (in C: returns 0).
