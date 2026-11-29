In the control room of the Bhakra dam, a sensor writes down the water level once every hour. Each reading is in millimetres from the danger mark: a positive number is above the mark, and a negative number is below it.

When the same reading shows up in several hours **in a row**, the water was steady. The engineers call such a stretch a **block**: a group of neighbouring readings that are all equal. A reading that differs from both of its neighbours is a block of length 1.

**Find the longest block. Print its length and the reading in it.**

If two or more blocks share the longest length, print the one that comes **first**. Two blocks with the same reading are still different blocks if something else sits between them.

Write the function `longestSameRun(a)`. It gets the array `a` of readings and returns two numbers: the length of the longest block, and its value. Do it in **one walk** with a counter for the current block. The program around it reads the input and prints the two numbers on one line, separated by a space.

There is always at least 1 reading, so the answer is at least `1` and a value from the list.
