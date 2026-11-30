**Example 4: the biggest of n values.** The invariant is "`best` is the largest value read so far". Before any value is read there is no "largest", so the first value is taken as it is (`i == 1`); after that, a value replaces `best` only if it is bigger.

| i | x | best after | invariant |
|---|---|---|---|
| 1 | -3 | -3 | largest of {-3} |
| 2 | 7 | 7 | largest of {-3, 7} |
| 3 | 2 | 7 | largest of {-3, 7, 2} |
| 4 | 7 | 7 | equal, so unchanged |
| 5 | -9 | 7 | largest of all 5 |

The common bug here is starting `best = 0` and skipping the `i == 1` case. With all values negative (`-5 -2 -8`), that version prints 0, which is not even one of the values. The invariant is false from row 1, and the trace shows it at once.
