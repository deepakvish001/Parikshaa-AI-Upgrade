**Find exactly which of `n` closed boxes hold a king, using at most 256 group queries.** Each box, numbered `1` to `n`, holds **one white king or nothing**. There can be up to 1000 boxes.

For a group of box numbers, a query tells you **only how many boxes of the group hold a king**.

Write `findKings(n)` (in Python and C: `find_kings`). It returns a string of `n` characters (in C it fills the array `kings`): character `i` is `1` if box `i` holds a king and `0` if it is empty. Call `ask` from the starter:

- `ask(group)` takes a list of box numbers from `1` to `n` (in C: `ask(group, size)`) and returns the number of kings in them. A box listed twice counts once. The list may be empty.
- After more than 256 calls the program prints `Too many questions`, stops, and the answer is wrong.

The input holds the hidden boxes for `ask`. Your function must not read them.
