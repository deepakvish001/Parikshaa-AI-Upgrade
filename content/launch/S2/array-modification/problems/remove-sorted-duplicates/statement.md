**Keep one copy of each number of a sorted array, in order, and print how many numbers are left and the clean list.**

The numbers are token numbers in **non-decreasing order**; a sticking machine prints some of them two or more times in a row.

Write the function `removeDuplicates(a)`. It gets the array `a` and changes it **in place**. Keep a write index. Walk over the array, and copy a value to the box at the write index only when it differs from the **last value you kept**. Return the write index, the number of values kept. The surrounding program prints that number on line 1 and the first that many boxes of `a` on line 2, with single spaces.

There is at least 1 token, so at least 1 number is always kept. If no number repeats, nothing changes.
