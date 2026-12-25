## Problem

**For each block, count the transformers whose rating divides every rating in the block.**

```text
Input          Output
6 4            2
4 8 4 12 6 9   1
1 4            0
1 2            0
2 5
5 6
```

Block 1 to 4 has ratings 4, 8, 4, 12. Both 4s divide all of them.

## Understand The Problem

- A rating that divides all ratings of the block cannot be larger than their gcd.
- The same rating at two places counts twice.

> **Note:** The smallest rating of a block is not always a base transformer.

## Coming Up With The Solution

### Example 1: a block whose gcd is missing

Take 9, 6, 12. The gcd is 3 and no rating is 3, so the count is 0. In 3, 6, 3 the gcd is 3 and it appears twice.

**Why this example?** It shows both a count of zero and a repeated base.

### Brute force

For each query, compute the gcd of the block and count matches. With long blocks this is about 900 million steps.

### Optimal

A base rating divides every rating, so it divides their gcd `g`. The gcd also divides the base rating, because it divides every rating. So the two are equal. Read `g` from a sparse table with two overlapping blocks. Overlap is harmless for a gcd but not for a count. So keep, for each rating, the sorted list of its positions, and count those between `l` and `r` with two binary searches.

## Writing The Solution

Read the input, call `baseCount`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:meters-that-measure-every-read-run]]

The time complexity is O((n + q) log n) and the extra space is O(n log n).

Common mistake: storing a count in the table and adding the counts of two blocks. The overlap is then counted twice.

**Gcd may overlap; counting may not.**
