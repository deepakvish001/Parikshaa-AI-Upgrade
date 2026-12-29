**For each `n`, print how many different box sizes appear while a box of `n` sweets is split down to boxes of 1.**

A box with more than one sweet is split into **two smaller boxes**, with `n / 2` rounded **down** and `n / 2` rounded **up** (7 gives 3 and 4; 6 gives two of 3). Every new box with more than one sweet is split the same way, until each holds 1 sweet. Count every size that ever appears once, including the first box of `n` and size 1.

For `n = 7` the sizes are 7, then 3 and 4, then 1, 2, 2 and 2, then 1s: different sizes 7, 4, 3, 2, 1, so 5.

You get `t` sizes, each up to `10^18`.

The starter gives only the skeleton: you write the reading, solving and printing.
