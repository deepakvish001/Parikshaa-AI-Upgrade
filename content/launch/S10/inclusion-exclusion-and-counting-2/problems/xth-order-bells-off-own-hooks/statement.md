Find line `x` of the sorted list of all ways to hang `n` bells so that no bell is on its own hook.

Bells and hooks are numbered `1` to `n`, and bell `i` usually hangs on hook `i`. In a valid order **every hook holds one bell and no bell is on its own hook**.

An order is written as the bell numbers on hooks `1, 2, ..., n`. The list is sorted like a dictionary: at the first hook where two orders differ, the smaller bell number comes first. The first line is line 1.

**Return the order on line `x`.** Print `-1` if the list has fewer than `x` lines.

Write the function `xthOrder(n, x)` (in Python and C: `xth_order`) that returns this order, or an empty list (in C: returns 0).
