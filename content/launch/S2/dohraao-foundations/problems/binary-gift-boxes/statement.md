Ghosh Sweets in Kolkata packs giant Diwali hampers. A hamper is a big box with `n` sweets inside. For the shop shelf it is **split**: a box with more than one sweet is opened and its sweets go into **two smaller boxes**, one with `n / 2` sweets rounded **down** and one with `n / 2` rounded **up**. So a box of 7 sweets becomes boxes of 3 and 4, and a box of 6 becomes two boxes of 3.

Every new box with more than one sweet is split again in the same way. Splitting stops when every box holds exactly 1 sweet.

The shop orders printed cardboard boxes from a press, and the press needs **one design for every box size** that ever appears, including the first box of `n` and the boxes of 1.

For `n = 7` the sizes that appear are 7, then 3 and 4, then 1, 2, 2 and 2, then 1s. The different sizes are 7, 4, 3, 2 and 1, so the press needs 5 designs.

You get `t` hamper sizes. **For each `n`, print the number of different box sizes that appear while the hamper is split down to boxes of 1.**

The sizes can be very large, up to `10^18`.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
