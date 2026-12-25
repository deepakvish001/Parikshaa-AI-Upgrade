## Problem

**Add up, over all stretches of the route, the length of cable from the substation shared by all poles of the stretch.**

```text
Input       Output
5 5         85
1 1 2 2
10 4 3 5
4 5 4 3 2
```

Single entries give 55. Only the stretches made of poles 4 and 5 share cable below the substation: 10 metres each, three of them. So the sum is 85.

## Understand The Problem

- The common cable of a stretch ends at the lowest common ancestor (LCA) of all its poles.
- A stretch with one entry has its whole supply path as common cable.
- Stretches are counted by position, so equal stretches at different places count again.

> **Note:** The answer can pass 2^31, so use a 64-bit type.

## Coming Up With The Solution

### Example 1: a route that goes deep, up and deep again

Take a line of poles 1, 2, 3 with lines of 7 and 2 metres and the route `3 1 3`. Singles give 9, 0 and 9. The neighbour pairs both meet at pole 1, value 0, so longer stretches add nothing. The sum is 18.

**Why this example?** One low value in the middle makes every stretch across it small. This is exactly what a minimum does.

### Brute force

Start at each position and extend the stretch one pole at a time, keeping the common pole. That is about 1.25 billion stretches for 50000 entries.

### Optimal

Let `b[j]` be the distance from the substation to the LCA of entries `j` and `j+1`. In a stretch, all these LCAs lie below or at the LCA of the whole stretch. At least one pair is split there. So the stretch's value is the minimum of its `b` values. Find each LCA with binary lifting. Then walk over `b` with a stack of (value, width) and keep the sum of minimums of all blocks ending at the current place. Add the single entries.

## Writing The Solution

Read the input, call `commonCableSum`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shared-cable-over-every-stretc-run]]

The time complexity is O((n + m) log n) and the extra space is O(n log n).

Common mistake: using only the first and last pole of a stretch. A pole in the middle can sit in another branch.

**The LCA of a block is the highest LCA of neighbours, so block LCA questions become block minimum questions.**
