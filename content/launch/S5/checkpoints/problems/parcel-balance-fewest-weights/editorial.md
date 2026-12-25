## Problem

**For each parcel, find the fewest weights that balance it on a two-pan scale.**

```text
Input       Output
3 4         2 3 3 -1
1 3 9
4 5 13 14
```

With 1, 3, 9 the parcel 5 is balanced by 9 against 5 + 1 + 3, using three weights. No placement reaches 14.

## Understand The Problem

- A weight on the right pan counts plus, one with the parcel counts minus.
- A weight kept aside counts nothing and is not used.
- Every parcel starts with all weights free.

> **Note:** The weights are fixed while the parcels change, which is why work can be shared between them.

## Coming Up With The Solution

### Example 1: a parcel that needs a weight beside it

Take weights 2 and 7 and a parcel of 5. Right pan only gives 2, 7 or 9. Putting 7 on the right and 2 beside the parcel gives 7 = 5 + 2, so two weights are used.

**Why this example?** It shows that subtracting is needed, not only adding.

### Brute force

For each parcel try all 3^n placements. With 2000 parcels and 531441 placements that is about a billion placements.

### Optimal

A recursion on the weight index makes three calls: skip, add, subtract. At the end of a path, record the total and the count, keeping the smaller count. This table is built once. Each parcel is then one lookup, or -1 when its total never appeared.

## Writing The Solution

Read the input, call `fewestWeights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parcel-balance-fewest-weights-run]]

The time complexity is O(3^n + q) and the extra space is O(3^n).

Common mistake: keeping the first count found for a total instead of the smallest.

**When queries share the same items, search once and remember the best for every total.**
