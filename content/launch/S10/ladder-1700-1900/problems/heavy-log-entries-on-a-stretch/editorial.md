## Problem

**For each shift count the bags that are strictly heavier than all earlier bags of their flight inside the shift.**

```text
Input       Output
5 3         4
1 2 1 1 2   2
5 4 3 6 9   4
1 5
3 4
2 5
```

Bag 3 has weight 3 and bag 1 of the same flight has weight 5. So bag 3 is skipped in every shift that holds bag 1, and written in the others.

## Understand The Problem

- A record is judged only inside the shift, so the same bag can be written in one shift and skipped in another.
- Equal weight is not enough: the bag must be strictly heavier.
- With up to 40000 bags and shifts, walking each shift is too slow.

> **Note:** There is one earlier bag that decides everything for a given bag, however long the shift is.

## Coming Up With The Solution

### Example 1: one flight, four bags

Weights 4, 7, 6, 8. Bag 3 is blocked by bag 2, the others have no block. Shift 1 to 4 writes 3 bags. Shift 3 to 4 does not hold bag 2, so it writes both.

**Why this example?** The same bag 3 changes from skipped to written when the left end moves past its block.

### Brute force

For every shift keep the heaviest weight of each flight while walking. It costs the length of the shift, up to about 1.6 billion steps in all.

### Optimal

Let `block[i]` be the nearest earlier bag of the same flight with weight at least `w[i]`. A stack per flight finds it: pop lighter bags, the top is the block. Bag `i` is skipped in `[l, r]` exactly when `block[i] ≥ l`, and then `block[i] < i ≤ r` as well. So the answer is the length `r − l + 1` minus the number of bags up to `r` whose block is at least `l`. Sweep `r` from left to right, add 1 at position `block[r]` in a Fenwick tree, and answer the shifts that end at `r`.

## Writing The Solution

Read the input, call `heavyLog`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:heavy-log-entries-on-a-stretch-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: comparing with only the previous bag of the flight. In 9, 1, 2 the last bag looks like a record but the 9 blocks it.

**When "first of its kind" depends on the left end, find the one earlier item that blocks each item.**
