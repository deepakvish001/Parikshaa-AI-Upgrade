## Problem

**Score every photo against every caption, average the loss of both sides, and name each photo by its nearest crop.**

```text
Input     Output
1         0.564190
2 2 2 2   0 1
0 10      0.580595 0.622805
0 1
3 4
0 2
4 3
0 1
1 0
3 4
0 5
-3 4
```

Photo 0 gives `0.54` of its row to its own caption and photo 1 gives `0.60`; the captions do nearly the same, so the loss is a little under $\log 2$, the loss of pure guessing between two.

## Understand The Problem

- Rows of the table are photos, columns are captions.
- Pairs of the same field are all right, and each gets an equal part.
- The cap acts on $e^s$, not on `s`.

> **Note:** The scale is learned as a logarithm so that it stays positive. The cap keeps it from growing until the softmax is all or nothing.

## Coming Up With The Solution

### Example 1: two sentences of unequal length

One crop has the sentences (10, 0) and (0, 1). Averaged raw, they give (5, 0.5), nearly the first sentence alone. As unit vectors they are (1, 0) and (0, 1) with the mean (0.5, 0.5), and unit length makes it (0.71, 0.71).

**Why this example?** It shows why the vectors are made unit length twice: once so every sentence has one vote, once so every crop is measured the same way.

### Brute force

Loop over all pairs and over the numbers of each vector. For 300 pairs with 32 numbers that is about 3 million multiplications for each side, slow in plain Python.

### Optimal

Make all vectors unit length. One product gives the table. Subtract the largest score of each row, then the log of the summed exponentials: that is the log-softmax and nothing overflows. Do the same on the turned table for the captions. Weight with the right-pair table, whose rows sum to 1. For the names, use the same steps on photos against crop vectors.

## Writing The Solution

Read the input, call `match_and_name`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N^2 D + N K D) and the extra space is O(N^2 + N K).

Common mistake: Taking the softmax first and its log later. With a scale of 10000 a share becomes 0 and its log is minus infinity.

**One table, read twice: along the rows for photos, down the columns for captions.**
