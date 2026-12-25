## Problem

**For each challenge, find how many blind picks win for certain.**

```text
Input     Output
4 4       5
5 2 4 1   11
1 2       -1
2 3       6
3 5
2 1
```

In challenge (2, 3) you can lose while holding all 5 laddoos of flavour 1, and 2, 2 and 1 of the others, which is 10. The 11th laddoo must complete a second flavour.

## Understand The Problem

- `t` is how many flavours you need, `r` how many laddoos of each.
- "For certain" means even for the unluckiest hand.
- `-1` means the tub itself does not have `t` flavours with `r` laddoos.

> **Note:** The tub is full again for every challenge.

## Coming Up With The Solution

### Example 1: three flavours, two needed

Take counts 6, 3, 2 and the challenge (2, 3). Two flavours have 3 or more, so it can be won. The worst hand takes all 6 of the first, 2 of the second and 2 of the third: 10. So 11 picks are needed.

**Why this example?** One flavour is emptied, one is stopped just below `r`, and one is smaller than `r` anyway.

### Brute force

List every possible hand and keep the largest one that does not win. The number of hands is the product of `a[i] + 1`, which is astronomically large.

### Optimal

The answer is the largest losing hand plus 1. A losing hand has at most `t - 1` flavours with `r` or more. Give those the largest counts and take them whole. Every other flavour gives at most `r - 1`, or all of it if it is smaller. Sort from large to small. Binary search the number `c` of counts that are at least `r`; if `c < t` print -1. Otherwise add the prefix sum of `t - 1`, then `(c - t + 1)(r - 1)`, then the sum of the counts below `r`, then 1.

## Writing The Solution

Read the input, call `fewestPicks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:blindfold-laddoos-enough-flavo-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: keeping the sum in 32 bits, or capping a small flavour at `r - 1` although it has fewer.

**To guarantee a goal, build the biggest failure first.**
