## Problem

**Count the ways to cut the row into batches that have a legal size, a strictly largest first server and a strictly smallest last server.**

```text
Input     Output
4 1 4     5
5 3 4 2
```

In `5 3 4 2` the single servers, the pair `5 3`, the pair `4 2` and the whole row are safe. These blocks cover the row in 5 ways.

## Understand The Problem

- A cut is chosen between two neighbours; the order of servers never changes.
- Ties break a batch: the first and the last server must be alone at the top and the bottom.
- The answer can be huge, so it is taken modulo `1000000007`.

> **Note:** Both rules together never involve a middle pair, only the two end servers.

## Coming Up With The Solution

### Example 1: six servers

Take `8 5 6 3 7 2` and a batch that ends at the value 3. The nearest earlier value that is not bigger than 3 does not exist, so every start is old enough. The possible first servers are those bigger than all after them: 8, 6 and 3 itself.

**Why this example?** It shows that 5 is not a possible start: 6 beats it, and it stays beaten forever.

### Brute force

For each end, try each start and check all servers of the batch. With `K` near `10^5` this is far beyond the limit.

### Optimal

Let `f(i)` be the ways for the first `i` servers. A start `l` is allowed for end `i` when `m[l]` is bigger than everything after it up to `i`: exactly the entries of a stack with falling values. The last server is the smallest when `l` is after the nearest earlier position with a value at most `m[i]`, found by a second stack. Add the size limits. The allowed starts are one unbroken part of the first stack. Keep running sums of `f(l-1)` next to that stack; push and pop keep them right. Two binary searches give the part.

## Writing The Solution

Read the input, call `drainPlans`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:drain-batches-leader-and-close-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Using `<` where ties must pop, which lets a batch have two equal leaders.

**Removed for good on a stack means never a valid start again.**
