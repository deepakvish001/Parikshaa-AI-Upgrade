**Move every 0 of an array to the end, keeping the other values in their old order, and print the array.**

The values are cups left in `n` freezer slots, left to right, and a sold-out slot shows `0`.

Write the function `moveZerosToEnd(a)`. It gets the array `a` and changes it **in place**, using a write index: walk over every box, copy each non-zero count to the next free place at the front, then fill the rest with zeros. It returns nothing. The surrounding program prints the array after the call on one line with single spaces.

If there is no 0, or every count is 0, the array stays as it is.
