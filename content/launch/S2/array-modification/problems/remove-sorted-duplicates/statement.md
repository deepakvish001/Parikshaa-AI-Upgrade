At Gupta Sweets in Jaipur, a small machine prints a paper token for every customer. The numbers only go up during the day, so the roll of tokens is in **non-decreasing order**. But the machine is old. When the paper sticks, it prints the same number two or more times in a row.

Kiran sits at the counter. At night she wants a clean list with **one copy of every token number**, in the same order, to match against the bills.

**Keep one copy of each token number, in order, and print how many numbers are left and the clean list.**

Write the function `removeDuplicates(a)`. It gets the array `a` and changes it **in place**. Keep a write index. Walk over the array, and copy a value to the box at the write index only when it is different from the **last value you kept**. At the end, return the write index: the number of values kept. The program around it prints that number on line 1 and the first that many boxes of `a` on line 2, with single spaces.

The roll has at least 1 token, so at least 1 number is always kept. If no number repeats, nothing changes.
