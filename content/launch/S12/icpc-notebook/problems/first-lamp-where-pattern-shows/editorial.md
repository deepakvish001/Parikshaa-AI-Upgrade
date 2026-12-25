## Problem

**For each start switch and target, find how many switches must be passed before the target can be built.**

```text
Input     Output
4 5       1
5 3 6 1   2
1 5       3
1 6       -1
2 7       0
3 8
4 0
```

With switches 5, 3, 6, 1 the first job is done by one press. The second needs 5 and 3. The third starts at switch 2 and needs 6 and 1. The value 8 has a bit no switch has.

## Understand The Problem

- Pressing switches combines their values with XOR.
- The answer counts passed switches, not pressed ones.
- A target of 0 needs no walk at all.

> **Note:** The set of values you can build from `a[l..r]` only grows when r grows.

## Coming Up With The Solution

### Example 1: three switches and one target

Take switches 6, 5, 3 and target 3, starting at switch 1. After switch 1 you can build 0 and 6. After switch 2 also 5 and 3, because 6 XOR 5 is 3. So the answer is 2, although switch 3 alone would also give 3 later.

**Why this example?** It shows that the nearest way can combine two switches instead of using one exact switch further along.

### Brute force

From l, keep every value you can build and add one switch at a time until x appears. The set can hold a billion values and there are 30000 jobs.

### Optimal

Sweep l from n down to 1 and add `a[l]` to a XOR basis. Each slot is named by a highest bit. If a slot is taken by a switch with a larger number, swap, and push the old vector further down with its own number. Then the vectors with number at most r span exactly the values of `a[l..r]`. To answer, reduce x by the slots and take the largest number used. If x is stuck, print -1.

## Writing The Solution

Read the input, call `lampsNeeded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-lamp-where-pattern-shows-run]]

The time complexity is O((n + q) · 30) and the extra space is O(n + q).

Common mistake: keeping the first vector that reached a slot. Then the basis still spans everything, but its numbers are too large.

**A basis that keeps the nearest elements answers questions about every prefix at once.**
