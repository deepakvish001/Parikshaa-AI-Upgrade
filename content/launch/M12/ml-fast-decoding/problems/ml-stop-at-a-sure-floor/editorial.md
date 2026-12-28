## Problem

**Find for each token the first layer that is sure enough, then report the mean layers used and how often the early answer equals the last one.**

```text
Input         Output
1             1.500000 0.500000
3 2 1 2 0.8
0.3
-1
1.5
0.5
1
0.9
1 -1
```

Token 0 uses 2 layers and agrees, token 1 uses 1 layer and does not: mean 1.5, share 0.5.

## Understand The Problem

- The line is reached when the chance is equal to it.
- The last layer always lets the token out, sure or not.
- Agreement compares with the word of the last layer, not with a true label.

> **Note:** A low line saves many layers but changes more answers; teams plot both numbers and choose a line.

## Coming Up With The Solution

### Example 1: one token, three layers

Largest chances 0.4, 0.75, 0.9 and line 0.7. The token leaves after layer 2, although layer 3 is surer. With line 0.95 it uses all 3 layers.

**Why this example?** It shows both rules at once: the first sure layer counts, and the last one is a safety net.

### Brute force

Loop over tokens, layers, words and dimensions. The largest case has about 280 million multiplications, too many for plain Python.

### Optimal

One matrix product gives the scores of all layers and tokens. Take away each token's largest score, so every exponent is at most 0; the largest chance is then 1 over the sum. Compare with the line, set the last row to true, and use `argmax` along the layers to find the first true value.

## Writing The Solution

Read the input, call `leave_early`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(L * n * d * V), all in array operations and the extra space is O(L * n * V).

Common mistake: Calling `argmax` on a column with no true value. It returns 0, and the least sure token seems to leave first.

**First sure floor, or the top floor.**
