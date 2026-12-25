## Problem

**Fill stores along a fixed walk of a subtree, allow single stores to be emptied, and report subtree totals.**

```text
Input     Output
4 6       5
1 1 2     5
2 3 4 2   8
1 1 7
2 2
3 2
1 1 4
2 2
2 1
```

The walk from village 1 goes 1, 2, 4, 3. After 7 sacks village 3 is still empty. Emptying village 2 removes its 3 sacks, and the next 4 sacks go there first because village 1 is full.

## Understand The Problem

- A round stays inside the subtree of its start village.
- Full stores take nothing, but the round goes on past them.
- Only one store is emptied by event 3.

> **Note:** Walking the round village by village visits many full stores and does nothing there.

## Coming Up With The Solution

### Example 1: an emptied store in the middle

Take a line 1, 2, 3 with capacity 1 each. A round of 9 sacks fills all three and 6 come back. Store 2 is emptied. A round of 1 sack from village 1 jumps over village 1 and lands in village 2.

**Why this example?** The next open place is not the next place, which is the whole difficulty.

### Brute force

Walk each round and each report village by village. With 30000 villages and 30000 events this is about 900 million steps.

### Optimal

Number the villages in the order of the walk. Every subtree is then one block, and a round from v visits that block from left to right. Keep a Fenwick tree with 1 for each store that has room. The next open place at or after position p is the k-th open one, where k is one more than the open places before p. A round fills some stores completely, which closes them, and at most one partly. Each closing is paid for by an earlier opening, and there are at most n + q openings. A second Fenwick tree holds the sacks for the reports.

## Writing The Solution

Read the input, call `storeTotals`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:grain-sacks-filling-village-st-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: closing a store that was only partly filled.

**When full places never need a visit, jump between the open ones and count the openings.**
