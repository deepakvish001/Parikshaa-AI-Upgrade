The school library in Kanpur gives every book a code from `1` to `100000`. Each time a book is issued, the librarian writes its code on a slip. At the end of the term there are `n` slips.

Mr. Siddiqui wants to move one book from shelf `L`..`R` to the front desk, so that more students see it. The shelf holds every book with a code from `L` to `R`. **Among the books on this shelf that were issued at least once, which one was issued the fewest times?**

A book that was never issued does not count: there is no slip for it, and Mr. Siddiqui is not sure it is even on the shelf. Slips with codes outside `L`..`R` belong to other shelves and do not count either.

If two or more books share the fewest issues, print the **smallest** code. If no book from the shelf was issued, print `-1`.

Write the function `rarestInRange(a, lo, hi)`, where `lo` is `L` and `hi` is `R`. It returns the code, or `-1`. The code that reads the input and prints the answer is already written.
