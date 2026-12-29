Find the most values held on the stack at one time while a postfix program runs, or `INVALID`.

A program is a line of characters:

- a lowercase letter is a value, put on top of the stack;
- each of `+`, `-`, `*`, `/` takes the top two values and puts back one result.

A program is **valid** if every operator finds at least 2 values and exactly 1 value is left at the end. `ab+c*` is valid; `a+b` and `ab` are not.

**For each line, print the largest number of values on the stack at the same moment, or `INVALID` if the program is not valid.**

Write `slotsNeeded(s)` (in Python and C: `slots_needed`) that returns that number, or `-1` for an invalid program.
