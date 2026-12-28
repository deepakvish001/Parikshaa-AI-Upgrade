## Problem

**Work out the exact chances of the total of n balls and the largest mistake made by a bell curve with the same mean and variance.**

```text
Input   Output
2       0.500000000 0.500000000 0.022750132
1 1     1.000000000 0.707106781 0.016947427
1 1
2 1
1 1
```

One ball with 0 or 1 run has mean 0.5 and sd 0.5. At s = 1 the bell is read at 1.5, two sd above the mean: 0.977250. The exact chance is 1, so the gap is 0.022750.

## Understand The Problem

- `counts` are turned into chances by dividing by their sum.
- The gap compares chances of "at most s", not single totals.
- Means add up, and variances of independent balls add up too.

> **Note:** This is why averages over many samples behave so well: the parts may be far from a bell, their sum is close to one. Rare large parts slow it down.

## Coming Up With The Solution

### Example 1: two balls from counts 6, 3, 1

One ball: 0.6, 0.3, 0.1. Total 0: 0.36. Total 1: 2 · 0.6 · 0.3 = 0.36. Total 2: 2 · 0.6 · 0.1 + 0.09 = 0.21. Total 3: 2 · 0.3 · 0.1 = 0.06. Total 4: 0.01. The sum is 1.

**Why this example?** The list is no longer falling from its first place; the hump of a bell begins to show.

### Brute force

Mix the lists with two plain loops. For 2000 balls and 9 kinds of runs that is about 144 million steps.

### Optimal

Start with the list `[1]`, the total of no balls, and convolve it with the one-ball list n times. Running sums give F. The bell has mean n · one and variance n · var. Read it at every s + 0.5 and take the largest absolute difference.

## Writing The Solution

Read the input, call `bell_gap`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 · m^2) and the extra space is O(n · m).

Common mistake: Reading the bell at s. That cuts the bar of the total s in half, and the gap then measures this cut and not the bell.

**Add enough independent parts and only their mean and variance remain visible.**
