## Problem

**Answer attention queries when only a short row for each word is stored and the long keys and values come from two matrices.**

```text
Input         Output
1             22.669564
3 2 1 1 1 2   15.000000
1 0
0 1
1 1
0
1
10
20
1
0
3 2
```

The short rows give keys 0, 1, 1 and values 10, 20, 30; hearing three words gives 22.669564, and the zero query over two words gives their mean, 15.

## Understand The Problem

- One short row serves all heads; each head has its own columns of the two matrices.
- `seen` can go up and down, so each query cuts the store for itself.
- The score is divided by the root of `d`, the size of a head's key, not by the root of `r`.

> **Note:** The store shrinks, and the long rows need not come back while writing.

## Coming Up With The Solution

### Example 1: one head, one word

Take the short row (2, 1), and a `WK` with rows (1, 0, 3) and (4, 5, 6). The long key is (6, 5, 12). With the query (1, 2, 1) the score is 6 + 10 + 12 = 28. The other way: the query against the two rows of `WK` gives 4 and 20, and 2 · 4 + 1 · 20 = 28.

**Why this example?** Both ways give 28, but the second one never makes the long key.

### Brute force

Write out every key and value for each query. With 20,000 words and 1,024 numbers in a key that is over 20 million numbers, 164 MB, for the keys alone.

### Optimal

A score is a product of three things, so the order is ours to choose. Multiply the query of head $h$ with that head's columns of `WK`: `r` numbers. Score them against the first `seen[j]` short rows and take the softmax. The values are linear in the short rows too, so mix the short rows with the weights first, and multiply the one mixed row by the head's columns of `WV`.

## Writing The Solution

Read the input, call `latent_answers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m · H · r · (n + d + e)) and the extra space is O(H · n).

Common mistake: Cutting the matrices with the axes in the wrong order. The shape `(r, H, d)` keeps each head's `d` columns together; `(r, d, H)` mixes them.

**When a big table is a product of small ones, move the big step to the side that has fewer rows.**
