A medicine box has lost its label. Its batch number is a hidden whole number from `1` to `n`. An old machine knows it. You may call `ask(m)`, which asks: **is the batch number at most `m`?** It returns true or false.

The machine is worn out. **At most once** among all your questions about one box it gives the wrong answer. It may also never be wrong. You do not know which.

For one box you may ask at most `2 · t + 1` questions, where `t` is the smallest whole number with `2^t ≥ n`. One more question ends the program with `Too many questions`, and the answer is wrong.

**Find the batch number of each of the `q` boxes.**

Write the function `findBatch(n)` (in Python and C: `find_batch`) that returns the number. The function `ask` is given to you.
