## Problem

**Find the shortest stretch of crates that can give every kitchen its number of usable crates.**

```text
Input       Output
5 2         3
2 1
3 0 1 3 2
```

Kitchens need 3 crates in all, and the last three crates can be shared out as 2 and 1, so the answer is 3.

## Understand The Problem

- Bit `j - 1` of a crate's number says whether kitchen `j` can use it.
- One crate serves one kitchen only.
- Adding crates to a stretch never hurts, so a sliding window applies once the test is quick.

> **Note:** Deciding the owner of a crate as soon as you see it is the trap: a later crate may make another choice better.

## Coming Up With The Solution

### Example 1: a promise made twice

Take two kitchens that need 1 each, and a stretch with one crate that both can use. Each kitchen alone sees one crate, which looks enough. Together they need 2 and see only 1.

**Why this example?** It shows why groups of kitchens must be checked, not only single ones.

### Brute force

Try each stretch and every way of giving its crates out. The number of ways grows exponentially.

### Optimal

Hall's condition says the crates can be shared out exactly when every group of kitchens has at least as many usable crates as the group needs in total. With `m` at most 4 there are only 15 groups. Keep one counter per group for the window. Adding or removing a crate changes the counters of the groups it helps. Count how many groups are still short; while it is zero, record the length and drop the left crate.

## Writing The Solution

Read the input, call `shortestLoad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lorry-load-for-island-kitchens-run]]

The time complexity is O(n · 2^m) and the extra space is O(2^m).

Common mistake: checking only single kitchens, or handing crates to the first kitchen that asks.

**Few buyers and flexible items: check every group, and slide the window.**
