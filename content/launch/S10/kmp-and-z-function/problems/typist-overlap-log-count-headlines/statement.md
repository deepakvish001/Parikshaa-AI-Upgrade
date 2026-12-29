Count the headlines of length `n` that produce exactly the given log.

A headline uses `K` different letters. After the letter at position `i` (counting from 1), the log holds `p[i]`: the largest length `L < i` such that the first `L` letters of the headline are the same as the last `L` letters typed so far.

The log may have mistakes, and then no headline gives it. **Return the count modulo `1000000007`.**

Write the function `countHeadlines(p, K)` (in Python and C: `count_headlines`).
