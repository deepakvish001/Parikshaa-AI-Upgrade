For the school fest accounts, the commerce teacher Fernandes ma'am uses an old pocket calculator that works in **postfix**. It keeps values in a column of **slots**, like a stack: a new value goes on top, and an operator takes values from the top.

A program for the calculator is a line of characters:

- a lowercase letter is a value (a stall's total): it is put in a new slot on top;
- each of `+`, `-`, `*`, `/` takes the top two values and puts back one result, so the stack gets one slot shorter.

A program is **valid** if every operator finds at least 2 values when it comes, and exactly 1 value is left at the end. For example `ab+c*` is valid, but `a+b` is not (the `+` finds only one value) and `ab` is not (two values are left).

The calculator has only a few slots, so ma'am wants to know how many slots each program needs. **For each line, print the largest number of values that are on the stack at the same moment while the program runs, or `INVALID` if the program is not valid.**

Write a function `slotsNeeded(s)` (in Python and C: `slots_needed`) that returns that number, or `-1` for a program that is not valid.
