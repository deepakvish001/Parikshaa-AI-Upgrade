## Problem

**Keep a line of folios under inserts and removals, and report its longest stretch and number of stretches.**

```text
Input     Output
4         3 1
1 0 3 7   5 1
1 3 2 7   4 3
1 2 4 5   5 1
2 3 6
```

The last removal is the interesting one: the two pieces of script 7 meet again and must be counted as one.

## Understand The Problem

- A packet is inserted as `c` folios, far too many to store one by one.
- Places count folios, not stretches.
- Stretches are maximal, so two equal neighbours never stay apart.

> **Note:** Lengths reach 3 · 10^13, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: a removal that joins

Take stretches of script 4 with width 6, script 9 with width 2, and script 4 with width 3. Remove places 6 to 8. The cut takes 1 folio of the first stretch and all of the middle one. What remains is 5 and 3 of script 4, which is one stretch of 8.

**Why this example?** A removal both cuts a stretch and creates a seam between equal scripts.

### Brute force

Keep one list entry per folio and walk it after each event. With packets of 10^9 folios it cannot even be stored.

### Optimal

Store one node per stretch, with its width. Each node also knows the folios under it, the number of nodes and the largest width. Split by folio count, and when the count falls inside a node, cut it into two nodes. Before two lines are merged, look at the last node on the left and the first on the right. If their scripts match, take the right one out and add its width to the left one. The answers are the root's largest width and node count.

## Writing The Solution

Read the input, call `scriptStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:repair-shelf-same-script-stret-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: fixing the seam after an insert only. A removal makes a seam too.

**Store runs, not items, and repair only at the seams.**
