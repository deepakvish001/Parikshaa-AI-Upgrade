You get `n` book issue slips, each with a book code from `1` to `100000`, and a range `L`..`R`. **Among the codes in this range that were issued at least once, which one was issued the fewest times?**

A code that was never issued does not count. Slips with codes outside `L`..`R` do not count either.

If two or more books share the fewest issues, print the **smallest** code. If no book from the shelf was issued, print `-1`.

Write the function `rarestInRange(a, lo, hi)`, where `lo` is `L` and `hi` is `R`. It returns the code, or `-1`. The code that reads the input and prints the answer is already written.
