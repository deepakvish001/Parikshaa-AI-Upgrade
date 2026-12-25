## Problem

**Count the winning first moves over all plots and report the first.**

```text
Input   Output
3 2     1 1 2
7 2
3 3
5 3
```

The plot values are 2, 1 and 1, so the XOR is 2. Only plot 1 can reach value 0.

## Understand The Problem

- Only squares of the short side are cut.
- At most k squares a turn.
- A plot with a side of 0 is finished.

> **Note:** The values are never larger than k.

## Coming Up With The Solution

### Example 1: a strip

Take k = 2 and a strip of 5 by 1. Quotient 5 sits on a finished plot of value 0, and 5 mod 3 = 2, so the value is 2. Cutting 2 squares leaves 3 by 1 with value 0, which wins.

**Why this example?** A strip is the simplest case: it is a plain take-away game.

### Brute force

Compute the value of every rectangle by mex over its moves. It needs time and memory of size a times b, hopeless for 10^18.

### Optimal

Write a = q·s + r. While q goes down the short side stays, and at q = 0 the plot becomes the smaller one of value h. So the values along q start at h and each is the mex of the previous k. A small table shows they repeat with period k + 1: h, then 0 to k without h. Fold this from the end of Euclid's algorithm to the plot. For a winning move, the needed value is total XOR value. The k positions before q in the period hold all other values, so at most one c works: find where the needed value sits, take c = (q - position) mod (k + 1), and check c is not above q.

## Writing The Solution

Read the input, call `winningCuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:land-plots-cut-few-squares-run]]

The time complexity is O(n log A) and the extra space is O(n + log A).

Common mistake: forgetting that h is skipped in the period.

**List small values along one line of the game and the period appears.**
