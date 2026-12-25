## Problem

**Choose stones that weigh exactly the target and have the largest total strength.**

```text
Input    Output
3 21     51
6 7 4
5 16 2
7 17 3
```

The greedy choice takes 5, 5 and 7 kg and misses 4 kg. Swapping both light stones for two of 7 kg fills it exactly, with strength 51.

## Understand The Problem

- The weight must be exact: a lighter choice is worth nothing.
- `stock` can be larger than anyone can use.
- The answer `-1` means that no choice fits, not that the strength is low.

> **Note:** The target is huge but the stones are light. Something must depend only on the stones.

## Coming Up With The Solution

### Example 1: tens and nines

Take stones of 10 kg with strength 100 and stones of 9 kg with strength 1, many of both, and target 38. The greedy choice is three tens, 8 kg are missing. Each ten that leaves for a nine loses 1 kg, so two tens stay and two nines come: 20 + 18 = 38. The strength is 202.

**Why this example?** Exactness can force out stones that looked perfect.

### Brute force

A table over all weights has 10^12 cells.

### Optimal

Compare the greedy choice with a best one. Line up the added and removed stones so that the running difference stays between `-W` and `W`: add when it is not positive, else remove. If a value comes twice, the stones in between have equal weight on both sides. Swap them back: the greedy stones are at least as strong per kilogram, so nothing is lost. So fewer than `2W` stones change, and at most `W²` kg go out. Remove first, then add, in a table of `W² + W` cells, with a moving maximum for each kind.

## Writing The Solution

Read the input, call `bestCounterweight`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:exact-counterweight-stones-run]]

The time complexity is O(n · W²), W is the largest weight and the extra space is O(W²).

Common mistake: a table of only `W` cells while you go kind by kind. The small running difference needs a mixed order.

**A best answer close to the greedy one makes a small table enough.**
