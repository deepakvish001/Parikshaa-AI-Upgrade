## Problem

**Slow each pair of a rotary model by its own factor for each text, and measure how much the scores move.**

```text
Input                 Output
1                     1.000000 2.934359
1 1 2 4 100 100 1 8   0.755669
400
0 1 0 1 0
2 1 0 1 0
30 1 0 1 0
```

The fast pair is kept and gets factor 1; the slow one gets 2.934. Only the slow pair moves the scores, and the key 30 tokens away moves most, by 0.756.

## Understand The Problem

- `factors` has one row a text and one column a pair, so `(B, d/2)`.
- A factor of 1 means the pair is left alone.
- `change` looks at absolute differences, so a fall counts as much as a rise.

> **Note:** Slowing every pair alike also keeps the angles in the known range, but then the fast pair turns less from one token to the next, and the model mixes up neighbours.

## Coming Up With The Solution

### Example 1: three pairs, stretch 4

Limits 1 and 16. Pairs with 20, 4 and 0.5 turns have shares 1, 0.5 and 0: 4 lies halfway from 1 to 16 by multiplication. Their factors are 1, 2 and 4.

**Why this example?** It has one pair of each kind, and the middle one shows why the logarithm is used.

### Brute force

Work out every text, query, key and pair with sines and cosines in a loop. With 1,000 queries and 850 keys that is far too slow in plain Python.

### Optimal

The share depends on the pair only and the stretch on the text only, so `s[:, None] ** (1 - t)` gives all factors. Multiply positions `(B, n, 1)` by speeds `(B, 1, d/2)` to get the angles. Turn queries and keys, multiply the matrices, do the same with the old speeds, subtract, and take the largest absolute value over the keys.

## Writing The Solution

Read the input, call `stretch_ruler`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(B nq nk d) and the extra space is O(B nq nk).

Common mistake: Using one stretch for the whole batch, or a stretch below 1 for a short text. Short texts must be read exactly as before.

**Stretch only what would run past the angles seen in training, and leave the fine marks of the ruler alone.**
