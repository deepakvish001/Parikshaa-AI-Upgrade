You get a sequence of non-zero numbers that ends with a **0**. The count of numbers is **not given**, and the 0 only marks the end. A sale is positive and money paid out is negative.

**Print how many entries there were, and then the entries from the last one to the first one.**

Write two functions:

- `readUntilZero()` reads numbers until the 0 marker and returns a list of the numbers before it. The 0 is not an entry, so it is not in the list.
- `reversedList(v)` returns a new list with the values of `v` from the last to the first.

The program around them prints the size of the list and the reversed list. If the very first number is the 0, there were no entries: print `0` and then an empty line.
