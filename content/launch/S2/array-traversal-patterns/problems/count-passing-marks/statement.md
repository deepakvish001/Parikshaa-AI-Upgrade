A coaching centre in Kota runs mock tests for many batches. Every test has its own **pass mark** `p`, because some papers are harder than others. Marks are whole numbers from 0 to 100.

For each batch the office gets the list of marks and the pass mark, and asks one question: **how many students passed?** A student passes when the mark is **at least** `p`. A mark exactly equal to `p` is a pass.

The input has `t` test cases, one per batch. Write the function `countPassing(a, p)`. It gets the array `a` of marks of one batch and the pass mark `p`, and returns how many marks are `>= p`. The program around it reads every test case, calls your function once per test case and prints each answer on its own line.

Each test case is counted on its own: the count of one batch must not carry over into the next. The answer can be 0 if nobody passed.
