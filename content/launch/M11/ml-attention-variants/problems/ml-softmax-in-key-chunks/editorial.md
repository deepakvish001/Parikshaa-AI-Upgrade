## Problem

**Compute exact softmax attention from chunks of keys when each chunk leaves only `e + 2` numbers a query, merged in any order.**

```text
Input     Output
1         1.098612 16.000000
2 1 1 3   1000.861995 17.067826
0
100
2 0
10 6
9.99 12
0 1
1 0
10 30
```

For query 100 the scores are 1000, 999 and 1000, so log Z is 1000 plus the log of 2.367879, and the output is 40.414553 / 2.367879 = 17.067826.

## Understand The Problem

- A state stands for a set of keys; it must not matter how that set was put together.
- The state of no keys is needed too, and two such states may meet.
- log Z is asked for because it shows whether the gathered weight is right, not only the mean.

> **Note:** The same three numbers join results from several machines.

## Coming Up With The Solution

### Example 1: two chunks for one query

Chunk 1 has scores 1000 and 998 with values 10 and 20: maximum 1000, sum 1.135335, value sum 12.706706. Chunk 2 has the score 1001 with value 40: 1001, 1, 40. The common maximum is 1001, so chunk 1 shrinks by 0.367879. The sums become 1.417667 and 44.674536, and the output is 31.512726.

**Why this example?** The second chunk has the larger score, so the finished sums of the first one must shrink.

### Brute force

Keep all scores and take one softmax. With 1,500 queries and 20,000 keys the table has 30 million numbers, 240 MB, and the keys are gone by then anyway.

### Optimal

Keep the largest score $M$, the sum $S$ of $\exp(\text{score} - M)$ and the sum $T$ of the same factors times the values. For two states let $M$ be the larger maximum; multiply each side's $S$ and $T$ by $\exp(M_{own} - M)$, which is at most 1, and add. No overflow is possible, and $S$ is at least 1 as soon as there is a key. At the end $\log Z = M + \log S$ and $o = T / S$.

## Writing The Solution

Read the input, call `merge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · n · (d + e) + m · p · e) and the extra space is O(m · (c + p · e)), c being the largest chunk.

Common mistake: Giving an empty chunk the maximum 0. If all real scores are near -20000, their factor becomes 0 and everything is lost.

**Keep a sum of exponentials as a maximum and a remainder, and it can be merged like any other sum.**
