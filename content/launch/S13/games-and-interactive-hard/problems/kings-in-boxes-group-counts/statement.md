The chess club packed its cupboard in a hurry. There are `n` closed boxes, numbered from `1` to `n`. Each box holds **one white king or nothing**, and nobody wrote down which.

Gopi has a machine that looks through closed boxes. You give him a group of box numbers. He puts the group into the machine and tells you **only how many boxes of the group hold a king**. The machine works at most **256** times. There can be up to 1000 boxes.

**Find out exactly which boxes hold a king.**

Write the function `findKings(n)` (in Python and C: `find_kings`). It returns a string of `n` characters (in C it fills the array `kings`): character `i` is `1` if box `i` holds a king and `0` if it is empty. Inside it call `ask`, which is in the starter:

- `ask(group)` takes a list of box numbers from `1` to `n` (in C: `ask(group, size)`) and returns the number of kings in these boxes. A box that is in the list twice is counted once. The list may be empty.
- If you call it more than 256 times, the program prints `Too many questions` and stops, and the answer is wrong.

The input holds the hidden boxes because `ask` needs them. Your function must not read them.
