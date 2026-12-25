A typist typed a headline of `n` letters on a typewriter with `K` different letter keys. The headline was lost. Only the proofreader's log is left.

After the letter at position `i` (counting from 1), the proofreader wrote `p[i]`: the largest length `L < i` such that the first `L` letters of the headline are the same as the last `L` letters typed so far.

**Count the headlines of length `n` that give exactly this log.** Print the count modulo `1000000007`. The log may have mistakes, and then no headline gives it.

Write the function `countHeadlines(p, K)` (in Python and C: `count_headlines`) that returns the count.
