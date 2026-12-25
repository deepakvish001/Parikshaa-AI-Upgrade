## Problem

**Add the fewest causeways so that no single break separates two ration islands.**

```text
Input   Output
5 5 2   1
4 5
1 2
2 3
3 1
3 4
1 5
```

In sample 1 the islands 1, 2 and 3 form a ring, so they stay joined. Only the causeways to 4 and to 5 can cut a ration island off. One new causeway from 4 to 5 closes a ring over both, so the answer is 1.

## Understand The Problem

- A causeway matters only if, without it, some ration island cannot reach another.
- Islands outside the ration list may be cut off.
- Two causeways between the same pair protect each other.

> **Note:** If there is one ration island, the answer is 0, however weak the map is.

## Coming Up With The Solution

### Example 1: a star with three arms

Take island 1 in the middle and ration islands 2, 3 and 4 on single causeways. There are three ends. A new causeway 2-3 protects the arms of 2 and 3. The arm of 4 is still alone, so a second one, 4-2, is needed.

**Why this example?** An odd number of ends shows why we round up.

### Brute force

Try 0, 1, 2, ... new causeways, every possible set, and break each causeway once. The number of sets explodes already for 30 islands.

### Optimal

A causeway whose loss splits the map is a bridge. Run one depth-first search from a ration island, with low values. A tree edge into island v is a bridge when `low[v]` is larger than the entry time of the parent. It is needed only when the part below v holds a ration island, because the root side holds one already. Join all non-bridge tree edges with a disjoint set, so each safe group becomes one point. The needed bridges then form a tree between these points. Every end of that tree must get a new causeway, and one causeway serves at most two ends. Pairing the ends across the tree covers every edge, so the answer is the number of ends plus 1, divided by 2.

## Writing The Solution

Read the input, call `newCauseways`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ration-islands-that-must-stay-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: skipping the parent island instead of the parent edge. Then a doubled causeway looks like a bridge.

**Keep only the bridges that matter, then pair the ends.**
