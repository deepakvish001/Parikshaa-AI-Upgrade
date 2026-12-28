## Problem

**Give the attention output of every new token when the memory holds only the first `s` and the latest `w` tokens.**

```text
Input       Output
1           10.000000
5 1 1 1 2   15.000000
0           20.000000
0           26.666667
0           33.333333
0
0
1
2
3
4
5
10
20
30
40
50
```

With equal weights each output is a mean. Tokens 1 to 3 fit, then token 2 leaves for token 4 and token 3 leaves for token 5, while token 1 stays.

## Understand The Problem

- The new token is added before anything leaves, and it is always part of its own sum.
- Nothing leaves until more than `s + w` tokens are in memory.
- With `s = 0` this is a plain window of the latest `w` tokens.

> **Note:** Models that slide over a long text often break when the very first tokens vanish, because much attention rests on them. Keeping a few of them costs almost nothing.

## Coming Up With The Solution

### Example 1: a chat of six tokens

Take `s = 2`, `w = 2`. After token 4 the memory is 1, 2, 3, 4. Token 5 takes the row of token 3: 1, 2, 5, 4. Token 6 takes the row of token 4: 1, 2, 5, 6.

**Why this example?** The rows are out of order after token 5, yet the sum is the same.

### Brute force

Keep a list, remove the item at place `s` and add up with loops. With 5000 tokens and a memory of 2500 that is over 10 million scores, each a loop over `d`: too slow in plain Python.

### Optimal

Reserve `s + w` rows once. The opening fills the first `s`. Every later token `i` writes to row `s + (i - s) mod w`, which is just the row of the token that leaves. Then one matrix product gives all the scores. Take off the largest score, use `exp`, divide by the sum and mix the values. While the memory is filling, read only the rows that are used.

## Writing The Solution

Read the input, call `windowed_outputs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n(s + w)d) and the extra space is O((s + w)d).

Common mistake: Evicting the oldest token of all. The window then slides over the opening, and the tokens that should stay are the first to go.

**A fixed opening and a ring that overwrites itself give an endless chat in a fixed memory.**
