## Problem

**Count the ways to cut the row so that each group has a heaviest container at one of its ends.**

```text
Input   Output
3       3
1 5 2
```

Only the whole row is bad, because 5 sits in the middle. So 3 of the 4 cuts count.

## Understand The Problem

- A plan is a set of cut positions.
- A heaviest container at either end is enough.

> **Note:** The count is taken modulo 1000000007, and a difference must be made non-negative.

## Coming Up With The Solution

### Example 1: a row with equal heaviest weights

Take 4 2 4. The last group starting at container 1 has 4 at both ends, so it is in both counts and must be counted once. Starts 2 and 3 are fine too.

**Why this example?** Equal weights make the two kinds of start overlap.

### Brute force

For each end, move the start left and keep the maximum. That is about 5 billion steps for 100000 containers.

### Optimal

Let way(r) count plans of the first r containers. The last group starts at l. If the last container is heaviest, l is after the last strictly heavier container, so these terms are one range of prefix sums. If the first is heaviest, no container from l to r beats a_l, which is exactly the monotonic stack of non-increasing weights; store running sums. If both hold, a_l equals a_r, which is the group of equal weights on top of the stack. Add the first two and subtract the third.

## Writing The Solution

Read the input, call `countPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:crane-lifts-heaviest-at-an-end-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: popping equal weights and losing an earlier start.

**Count each kind of start, then subtract the overlap.**
