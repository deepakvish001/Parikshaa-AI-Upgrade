## Problem

**Count the blocks of customers that can all get exact change, starting with an empty drawer.**

```text
Input              Output
5                  8
50 100 50 50 200
```

From customer 1 the drawer lasts to the end; the other starts stop early, for 8 good shifts in all.

## Understand The Problem

- A `100` needs one `50` back.
- A `200` needs `100 + 50`, or three `50` notes.
- Change can only come from earlier customers of the same shift.

> **Note:** Using a `100` note first is never worse, because nobody else can use it except a `200`.

## Coming Up With The Solution

### Example 1: a 200 with no 100 note

Take 50, 50, 50, 200, 50. After three customers there are three `50` notes. The `200` finds no `100`, so all three go out. The last customer pays exactly, leaving one `50`. All five prefixes are fine.

**Why this example?** It is the case where one `200` costs two extra `50` notes.

### Brute force

Simulate from every start. With 60000 customers that is about 2 billion steps.

### Optimal

Let `A` be the count of 50s minus the others, and `B` the count of 200s minus 100s, both from the shift start. A `200` misses a `100` note exactly when `B` reaches a new high above 0. So the drawer holds `A(t) − 2·max(0, max B)` notes of 50. The shift is good while this never goes below 0. In prefix sums: `A[t] − 2·B[s] ≥ A[l] − 2·B[l]` for `s` from `l` to `t`. A segment tree node stores the largest `B`, the smallest `A` and the smallest `A[t] − 2·B[s]` with `s ≤ t`. Walk right from `l` to the first node that breaks it.

## Writing The Solution

Read the input, call `goodShifts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shifts-where-teller-gives-chan-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: moving the end of the window only forward. Removing the first customer can make a good shift bad.

**A greedy that is fixed can often be written as a condition on prefix sums, and then searched fast.**
