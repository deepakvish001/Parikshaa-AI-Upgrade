**Remove every `x` from a list of house numbers, keep the others in order, and print how many are left and the new list.**

The list is a delivery route: house numbers in riding order. A house can appear more than once, and house `x` has cancelled every box.

Write the function `removeAll(a, x)`. It gets the array `a` and changes it **in place**: walk with a read index, copy every value that is not `x` to the box at a write index, and move the write index on. Return the write index, the new length. The surrounding program prints that length on line 1 and the first that many boxes of `a` on line 2, with single spaces.

House `x` may not be on the route; then nothing changes. If every house is `x`, the new length is 0 and line 2 is empty.
