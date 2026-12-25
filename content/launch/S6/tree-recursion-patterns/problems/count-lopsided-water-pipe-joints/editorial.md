## Problem

**Count the joints where one side reaches at least 2 joints further than the other.**

```text
Input                Output
8                    2
1 2 3 4 -1 -1 -1 5
```

Joint 4 has one pipe below, so its reaches are 1 and 0, which is fine. Joint 2 has 2 and 0, and the main joint has 3 and 1. Those two are lopsided.

## Understand The Problem

- Each number is one joint, and the tags do not change the answer.
- A missing side has reach `0`.
- A difference of exactly 1 is still fine.

> **Note:** Every joint is judged on its own, even below a lopsided one.

## Coming Up With The Solution

### Example 1: a small fork and a short line

Take `6 1 2 -1 -1 3 -1 4`. Joint 4 is at the bottom and reports 1. Joint 3 has 1 and 0 and reports 2. Joint 2 has 2 and 0, so it is lopsided and reports 3. Joint 1 reports 1. The main joint has 1 and 3, so it is lopsided as well. The count is 2.

**Why this example?** It has lopsided joints at two different depths.

### Brute force

For every joint, walk down each side level by level to measure it. On a long line of joints the same pipes are measured again and again, which is O(n^2).

### Optimal

Each joint needs only the two reaches below it, so work from the bottom up. A call returns the reach of the part it starts at: 0 for an empty place, otherwise the larger side plus 1. Between getting the two answers and returning, compare them and raise a counter when they differ by more than 1. One visit per joint gives O(n).

## Writing The Solution

Read the input, call `lopsidedJoints`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:count-lopsided-water-pipe-join-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: judging only the main joint, or treating a difference of 1 as lopsided.

**One bottom-up walk can return one number and count another.**
