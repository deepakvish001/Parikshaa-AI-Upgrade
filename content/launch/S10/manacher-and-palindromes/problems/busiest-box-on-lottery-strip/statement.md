A lottery seller prints a long strip of `n` boxes with one digit in each; the digits form the string `s`. Every block of neighbouring boxes whose digits read the same forwards and backwards is a **lucky block**.

The **load** of a box is the number of lucky blocks that contain it. Blocks at different places are counted separately, even if their digits are the same.

**Find the largest load of any box, and how many boxes have that load.**

Write the function `busiestBox(s)` (in Python and C: `busiest_box`) that returns these two numbers.
