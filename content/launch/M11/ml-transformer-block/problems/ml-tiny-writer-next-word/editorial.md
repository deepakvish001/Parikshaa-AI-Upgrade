## Problem

**Rebuild a small GPT from a flat list of weights and give the scores and the best next words after a text.**

```text
Input                                                                                                                                                                             Output
1                                                                                                                                                                                 -0.999998 0.999998 0.000000
3 2 2 1 1 1                                                                                                                                                                       1 0.665240 2 0.244729
1 0 0 1 1 1 0 0 0 2 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 1 0 0
2 2 0 1
```

With an empty block only the two tables matter: the last word becomes (0, 3), is cleaned to about (-1, 1), and fits word 1 best.

## Understand The Problem

- `flat` has $Vd + Cd + L(12d^2 + 13d) + 2d$ numbers; a reader that ends anywhere else is wrong.
- `C` limits what the model reads, not how long a text may be.
- `k` changes only the list, never the chances.

> **Note:** This is the shape of GPT-2: its small model has 12 blocks, 12 heads and 768 numbers for each word. Only the sizes and the training differ from yours.

## Coming Up With The Solution

### Example 1: a text that is too long

Let `C` be 3 and the text 7, 4, 4, 9, 2. The model reads 4, 9, 2 at places 0, 1, 2. The answer is about what follows 2, so it is the row of place 2 that meets the word table.

**Why this example?** It shows the cut at the front and the new place numbers.

### Brute force

Follow every number of every word with plain loops. It is right, but a model with 32 numbers a word and 4 blocks already needs millions of steps for one text.

### Optimal

Unpack with a reader that takes a shape. Then keep one table `x` of shape `(n, d)`. For attention, cut the `3d` columns in three, bring each to `(heads, n, d / heads)`, hide later words with minus infinity, take the softmax, join the heads and add. Add the feed-forward part in the same way. At the end only the last row is cleaned and compared with `E`. A stable sort on the negative logits keeps equal words in order.

## Writing The Solution

Read the input, call `next_words`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L (n^2 d + n d^2)) for one text and the extra space is O(heads n^2 + n d).

Common mistake: Dividing by the root of `d` instead of the root of `d / heads`. With one head everything looks right.

**One table goes in, every part adds to it, and its last row chooses the word.**
