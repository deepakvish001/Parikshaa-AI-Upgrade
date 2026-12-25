## Problem

**Count the places for a crate of length `len` after the first `t` breakdowns.**

```text
Input   Output
7 2 4   5
3 6     2
2 1     1
2 2     1
1 4
0 7
```

After rollers 3 and 6 break, the runs have lengths 2, 2 and 1. A crate of length 2 has one place in each run of length 2, so 2 places.

## Understand The Problem

- The working rollers form separate runs.
- A run of `s` rollers gives `s - len + 1` places if `s ≥ len`, else none.
- All questions are known before we answer, so we may answer them in any order.

> **Note:** Places overlap, so a run of 4 has 3 places for length 2.

## Coming Up With The Solution

### Example 1: one repair joins two runs

Take 7 rollers with roller 4 broken. The runs are 3 and 3, so a crate of length 3 has 2 places. Repair roller 4: one run of 7, so 5 places.

**Why this example?** Merging runs creates places that neither run had.

### Brute force

For every question walk the row. With 40000 questions and 60000 rollers that is over 2 billion steps.

### Optimal

Sum over runs with `s ≥ len` of `s - len + 1` equals `S - (len - 1)·C`, where `C` is their number and `S` their total length. Sort the questions by `t`, largest first, and start with every broken roller broken. To move back in time, repair a roller and join it with its working neighbours in a union-find. Each old run is removed from the trees and the new one is added. Two Fenwick trees, indexed by run length, hold counts and totals, so `C` and `S` come from one prefix query.

## Writing The Solution

Read the input, call `countPlaces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:broken-rollers-places-for-a-cr-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: forgetting to remove one of the old runs when two are joined.

**When deletions are hard, read time backwards and only add.**
