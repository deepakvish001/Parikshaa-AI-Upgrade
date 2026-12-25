A printing press has two ink drums. Each drum holds one colour at a time. Colours are numbered `1` to `k`. Both drums are empty at the start.

There are `n` jobs, done **in the given order**. Job `i` needs colour `a[i]`, so that colour must be in one of the drums when the job is printed. To put colour `c` into a drum (an empty drum or one with another colour) costs `w[c]` rupees. You choose which drum to use. The old ink is thrown away.

**Find the smallest total cost of printing all the jobs.**

Write the function `minInkCost(n, k, a, w)` (in Python and C: `min_ink_cost`) that returns this number.
