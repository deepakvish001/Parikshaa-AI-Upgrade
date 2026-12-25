## Problem

**Find the fewest marks from the typed page to the original, if it is at most `k`.**

```text
Input    Output
3        1
preses
press
```

The typed page has one `e` too many. Deleting it is enough, so the answer is 1.

## Understand The Problem

- A mark is an insert, a delete, a replace or a swap of neighbours.
- A swapped pair is never touched again.
- Above `k` marks the answer is only `-1`.

> **Note:** Both texts can have 400000 letters, but `k` is at most 500.

## Coming Up With The Solution

### Example 1: a swap and a missing letter

Take `cta` and `cats`. With 0 marks only `c` matches. With 1 mark, swapping `ta` covers three letters of both. One letter `s` is still left in the original. With 2 marks it is inserted, so the answer is 2.

**Why this example?** It shows that the point to remember is how far each difference of positions can get.

### Brute force

A table of every prefix of `s` against every prefix of `t` has `1.6·10^11` cells.

### Optimal

Let `d = i - j` be a diagonal of that table. Equal letters are free, and along a diagonal the cost never goes down. So for each `e` keep only the furthest `i` on each diagonal. To build step `e`, replace moves one ahead on the same diagonal, delete comes from `d - 1`, insert from `d + 1`, and a swap moves two ahead when the two letters cross. Keep the best, stay inside both texts, then slide over equal letters. Find the slide length with prefix hashes and binary search. Stop when diagonal `|s| - |t|` reaches the end of `s`.

## Writing The Solution

Read the input, call `fewestMarks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:proofreader-marks-within-the-l-run]]

The time complexity is O(k² · log n + n) and the extra space is O(n + k).

Common mistake: choosing the mark at each difference by looking a little ahead. A cheap choice now can cost more later.

**When the answer is small, search by the answer and keep only the frontier.**
