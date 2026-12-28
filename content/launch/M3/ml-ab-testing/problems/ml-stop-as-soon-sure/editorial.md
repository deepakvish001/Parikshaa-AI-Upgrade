## Problem

**For each trial, find the first visitor after whom one of the two rates is clear enough.**

```text
Input             Output
1                 new 5 3.195159298
3 0.05 0.2        old 4 -1.880014517
0.2 0.5 1101110   open 4 0.892574205
0.2 0.5 0000
0.2 0.5 0101
```

Each order adds $\log 2.5 = 0.916$ and each other visitor adds $\log 0.625 = -0.470$. Four orders and one miss make 3.195, above the limit 2.773.

## Understand The Problem

- The two limits are not mirror images unless `alpha` equals `beta`.
- `q` may be below `p`; the formulas stay the same.
- `-1` is no visitor at all, neither yes nor no.

> **Note:** The limits are made for looking after every visitor. A usual test with a fixed size is not, and looking at it daily breaks it.

## Coming Up With The Solution

### Example 1: a rate of 0.1 or 0.3

`alpha` = `beta` = 0.1 gives limits 2.197 and -2.197. An order adds 1.099, a miss -0.251. For the answers 1, 0, 1, 1 the score is 1.099, 0.847, 1.946, 3.045: the verdict `new` comes with visitor 4.

**Why this example?** The miss costs one more visitor, which shows both kinds of steps.

### Brute force

Loop over trials and visitors and stop at a limit. That is right, but slow in Python for thousands of long trials.

### Optimal

The log of a product is a sum, so each answer is a fixed step. Give each trial its two steps with shape `(E, 1)`, fill 0 for `-1`, and take running totals along the rows. Mark the places outside the band; `argmax` finds the first mark. It also gives 0 for a row without marks, so use the real length there.

## Writing The Solution

Read the input, call `first_sure`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(E T) and the extra space is O(E T).

Common mistake: Searching for the upper limit first. A trial that fell out at the bottom has ended, even if it would climb later.

**Turn evidence into steps, then read only the first crossing.**
