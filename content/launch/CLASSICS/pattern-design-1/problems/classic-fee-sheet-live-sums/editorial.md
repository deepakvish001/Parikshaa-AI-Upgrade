## Problem

**Keep a small sheet where formulas follow the cells they add.**

```text
Input            Output
8                5
set A1 2         13
set B1 3         26
sum C1 2 A1 B1
get C1
set A1 10
get C1
sum D1 1 A1:C1
get D1
```

The formula in `C1` gives 5, then 13 after `A1` changes. `D1` covers three cells, one of them a formula.

## Understand The Problem

- `set` stores a number and removes a formula.
- `sum` stores a rule; a cell covered twice counts twice.
- `get` must reflect every change made so far.

> **Note:** The sheet has only 676 cells, and formulas never form a loop.

## Coming Up With The Solution

### Example 1: a ladder of formulas

Let `A1` be 1 and `A2` be 1. Let `A3` add `A1` and `A2`, and `A4` add `A3` and `A2`. Reading `A4` needs `A3`, which needs `A2` again, so `A2` is asked twice.

**Why this example?** In a long ladder the repeated asks double again and again.

### Brute force

After every change, add up all formulas repeatedly until no value moves. A long chain needs one pass per link, so one change can cost hundreds of passes.

### Optimal

Turn each formula into a list of (cell, count) pairs by opening its rectangles; that is at most 676 pairs. `set` clears the list and writes the number. `get` runs a depth-first walk: a cell without a list returns its number, and a formula returns the sum of `count × value`. Keep a memo for this one read, so every formula cell is worked out once. The next read starts fresh, so nothing can go stale.

## Writing The Solution

Make one `Sheet`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-fee-sheet-live-sums-run]]

The time complexity is O(k · n) for a formula, O(E) for a get and the extra space is O(E), E is the number of stored references.

Common mistake: saving the sum as a number, or keeping the memo after a change.

**Store the rule, not the answer, and never work out the same cell twice in one read.**
