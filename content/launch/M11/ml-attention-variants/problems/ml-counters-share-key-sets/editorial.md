## Problem

**Run causal attention in which several query heads read the same keys and values.**

```text
Input       Output
1           2.000000 2.000000
2 2 2 1 1   4.000000 5.810297
1.00 0.00
0.00 1.00
1.00 1.00
0.00 3.00
0.00
1.00
2.00
6.00
```

One set serves both heads. The question 0 treats both keys alike and gives 4; the question 3 likes the key 1 and gives 5.8103.

## Understand The Problem

- `Q` has `H` heads, `K` and `V` have only `G`.
- `G = H` is plain attention, and `G = 1` lets all heads share one set.
- The output keeps the full width `H * s`.

> **Note:** Sharing saves memory while a model writes: only keys and values are stored, never queries. With 8 query heads and 2 sets the store is a quarter of the plain one.

## Coming Up With The Solution

### Example 1: six heads, three sets

With `H = 6` and `G = 3` each set serves 6 / 3 = 2 heads. Heads 0 and 1 use set 0, heads 2 and 3 use set 1, heads 4 and 5 use set 2.

**Why this example?** Dealing the sets out like cards would give 0, 1, 2, 0, 1, 2, which is another model.

### Brute force

Three loops, over heads, tokens and earlier tokens. With 16 heads and 500 tokens that is 2 million scores, each a dot product in slow Python.

### Optimal

Reshape each product to `(n, heads, s)` and move the head axis to the front. Repeat every set `H / G` times in a row, so slice `h` of `K` now belongs to head `h`. One batched product gives all scores. Put minus infinity on later tokens, take off the largest score of each row and use `exp`. Multiply by the values, move the head axis back and join.

## Writing The Solution

Read the input, call `shared_attention`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 * H * s) and the extra space is O(n^2 * H).

Common mistake: Using `reshape(H, n, s)` directly. The shape is right but the numbers of different tokens are mixed; the axes must be turned, not only renamed.

**Repeat the sets for their neighbours, and the rest is attention as you know it.**
