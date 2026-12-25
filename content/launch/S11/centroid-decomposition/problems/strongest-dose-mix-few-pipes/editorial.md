## Problem

**Find the largest XOR of pipe codes over all routes of at most `k` pipes.**

```text
Input   Output
5 2     10
1 2 2
2 3 8
3 4 1
4 5 4
```

Runs of one pipe give 2, 8, 1 and 4. Runs of two give 10, 9 and 5. So 10 wins, while the three-pipe value 11 is over the limit.

## Understand The Problem

- The value of a run is the XOR of its codes.
- At most `k` pipes may be used.
- The empty run gives 0.

> **Note:** XOR can go down when a run gets longer, so longer is not always better.

## Coming Up With The Solution

### Example 1: two arms with a choice

At junction `c` the arm values are 5 with 1 pipe and 2 with 3 pipes, in other branches. A new arm has value 2 with 2 pipes and `k = 4`. It may only join arms of at most 2 pipes: 2 XOR 5 = 7. The arm of 3 pipes is not allowed, even if its value had looked better.

**Why this example?** The pipe budget can rule out the partner that the plain trie would choose.

### Brute force

Walk up to `k` pipes from every junction. With `k` near `n` that is about 400 million steps.

### Optimal

At the centroid `c`, a route through `c` is two arms. Its value is the XOR of the arm values, and the lengths add. Insert arm values into a binary trie of 16 levels, and in each node keep the smallest length of any arm that passed through it. For a new arm with `d` pipes, walk the trie from the top bit, and prefer the child with the opposite bit only if its smallest length is at most `k - d`. Query a whole branch before inserting it. Then remove `c` and repeat in every branch.

## Writing The Solution

Read the input, call `strongest_mix`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:strongest-dose-mix-few-pipes-run]]

The time complexity is O(16 · n log n) and the extra space is O(16 · n).

Common mistake: checking the length only at the leaf, or keeping the first length seen in a trie node instead of the smallest.

**A constraint inside a greedy trie walk must be checked at every step, using the best value in the subtree.**
