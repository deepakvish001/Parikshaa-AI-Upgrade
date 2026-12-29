**For each of `t` batches, count the students who passed.**

A student passes when the mark is **at least** the batch's pass mark `p`; exactly `p` is a pass. Marks are whole numbers from 0 to 100.

Write the function `countPassing(a, p)`. It gets the array `a` of marks of one batch and `p`, and returns how many marks are `>= p`. The surrounding program reads every test case, calls your function once per test case and prints each answer on its own line.

Each test case is counted on its own: a count must not carry over into the next. The answer is 0 if nobody passed.
