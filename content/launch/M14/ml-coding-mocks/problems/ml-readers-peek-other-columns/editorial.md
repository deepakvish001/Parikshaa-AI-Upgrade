## Problem

**Repair an attention with several heads so that each head reads and writes only its own columns.**

```text
Input   Output
1       1.000000 2.761594
2 2 2   1.964028 2.995055
0 1
2 3
1 0
0 1
1 0
0 1
1 0
0 1
1 0
0 1
```

Head 0 must see 0 and 2, the first column. The broken program gives it 0 and 1, the first row.

## Understand The Problem

- A head owns columns; it always reads every word.
- The scores are divided by the root of the head's own number of columns.
- The heads stand side by side in the order 0, 1, 2, ...

> **Note:** The shapes are right in both versions, so no error appears. Only the meaning of the axes is wrong.

## Coming Up With The Solution

### Example 1: numbers 0 to 11

Put 0 to 11 in 3 rows of 4 columns and use 2 heads. Head 0 should hold 0 1, 4 5, 8 9. A direct cut into (2, 3, 2) gives it 0 1, 2 3, 4 5: word 0 whole and half of word 1.

**Why this example?** Counting numbers show their own old place, so you can read off what went where.

### Brute force

Pick the columns of each head by hand in loops over heads and pairs of words. It is right, but 1000 words with 32 columns need about 64 million multiplications.

### Optimal

A reshape only cuts the reading order into pieces. The pieces of one row are its heads, so cut to (n, heads, size), then swap the first two axes; now each head has a table of words by columns. The join is the same road back: swap first, then make (n, d). With one head or one word the swap changes nothing, which is why those tests passed.

## Writing The Solution

Read the input, call `many_readers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 * d + n * d^2) and the extra space is O(n^2 * heads).

Common mistake: Repairing the split and forgetting the join, which has the same fault.

**Reshape cuts, transpose moves: when axes change places you need both.**
