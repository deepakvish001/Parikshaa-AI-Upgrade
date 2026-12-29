Find the largest number of palindrome substrings that contain one position, and how many positions reach it.

The string `s` has `n` digits, one per box. A block of neighbouring boxes whose digits read the same forwards and backwards is a **lucky block**.

The **load** of a box is the number of lucky blocks that contain it. Blocks at different places are counted separately, even if their digits are the same.

**Return the largest load of any box, and how many boxes have that load.**

Write the function `busiestBox(s)` (in Python and C: `busiest_box`).
