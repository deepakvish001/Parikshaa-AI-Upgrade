**Find the longest block of equal neighbouring readings, and print its length and value.**

A block is a group of neighbouring readings that are all equal (hourly water levels in millimetres from a danger mark, which can be negative). A reading that differs from both neighbours is a block of length 1.

If two or more blocks share the longest length, print the one that comes **first**. Blocks with the same reading are different blocks if something else sits between them.

Write the function `longestSameRun(a)`. It gets the array `a` and returns two numbers: the length of the longest block and its value. Do it in **one walk** with a counter for the current block. The surrounding program prints the two numbers on one line, separated by a space.

There is at least 1 reading, so the length is at least `1`.
