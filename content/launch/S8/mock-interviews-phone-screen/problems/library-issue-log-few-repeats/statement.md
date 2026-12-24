A school library notes the number of every book it issues, in order. The librarian wants a long run of **neighbouring** entries with little repetition.

In a run, an entry is a **repeat** if the same book number appears earlier inside that run. So a book that appears 3 times in a run gives 2 repeats. A run is good if it has **at most `k` repeats in total**.

**Find the length of the longest good run, and the position where it starts.** Positions start at `1`. If several good runs have the longest length, take the one that starts first.

Write the function `longestRun(n, k, book)` (in Python and C: `longest_run`) that returns the length and the start.
