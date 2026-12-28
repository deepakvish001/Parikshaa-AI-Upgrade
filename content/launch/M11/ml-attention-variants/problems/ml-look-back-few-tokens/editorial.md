## Problem

**Compute attention in which each token sees itself and `w - 1` tokens before it, without storing all pairs.**

```text
Input     Output
1         3.000000
3 1 1 2   4.000000
0.00      7.000000
0.00
0.00
1.00
1.00
1.00
3.00
5.00
9.00
```

With equal scores each output is a mean of the last two values: 3, then 4, then 7.

## Understand The Problem

- The softmax runs over the window only, so its weights add up to 1 there.
- The first tokens have smaller windows.
- The window can be longer than the text.

> **Note:** Stacking layers brings distant words back: after 4 layers with a window of 100, news can travel almost 400 tokens.

## Coming Up With The Solution

### Example 1: all scores equal

`w = 3`, values 2, 4, 9, 1. The outputs are 2, then (2 + 4) / 2 = 3, then (2 + 4 + 9) / 3 = 5, then (4 + 9 + 1) / 3 = 4.6667.

**Why this example?** The third output still sees the first value and the fourth does not, which fixes the window's edge.

### Brute force

Build the full table and hide what is outside the window. For 20000 tokens that is 400 million numbers, 3.2 GB, and almost all of them are thrown away.

### Optimal

Store only the band. Row `i`, column `b` holds the score of token `i` with token `i - b`. One column comes from `Q[b:]` and `K[:n - b]`, multiplied row by row. With `w = 200` that is 4 million numbers, 32 MB. Places with no token stay at minus infinity, so `exp` makes them 0. Then use the same shift to add the weighted values.

## Writing The Solution

Read the input, call `look_back`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * w * (d + p)) and the extra space is O(n * w).

Common mistake: Filling the missing places with score 0. After `exp` a 0 becomes 1, so tokens that do not exist take weight from the real ones.

**Let the table follow the shape of the work: one column for each step back.**
