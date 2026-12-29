**Find the hidden batch number of each of the `q` boxes**, a whole number from `1` to `n`.

- `ask(m)` asks: **is the batch number at most `m`?** It returns true or false.
- **At most once** among all your questions about one box the answer is wrong. It may also never be wrong. You do not know which.
- For one box you may ask at most `2 · t + 1` questions, where `t` is the smallest whole number with `2^t ≥ n`. One more question ends the program with `Too many questions`, and the answer is wrong.

Write the function `findBatch(n)` (in Python and C: `find_batch`) that returns the number. The function `ask` is given to you.
