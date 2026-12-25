## Problem

**Find the earliest and latest turn every gate can have.**

```text
Input   Output
5 3     1 3
1 3     1 3
2 3     3 4
3 4     4 5
        1 5
```

Gates 1 and 2 are forced before gate 3, and gate 4 is forced after it. So gate 3 takes turn 3 or 4. Gate 5 has no rule, so it can be first or last.

## Understand The Problem

- "Forced before" includes gates reached through a chain of rules.
- Every gate not forced before or after `g` may be put on either side.
- All turns are different, from 1 to `n`.

> **Note:** The two numbers of different gates may come from different orders.

## Coming Up With The Solution

### Example 1: a diamond

Take rules `1 2`, `1 3`, `2 4`, `3 4`. Gate 4 has gates 1, 2 and 3 before it, so it is 4th. Gates 2 and 3 can swap, so each takes turn 2 or 3. Adding counts would count gate 1 twice for gate 4.

**Why this example?** The top gate is reached through two ways, which shows why sets are needed and not sums.

### Brute force

Try all permutations. This is possible only for about 8 gates.

### Optimal

All forced-before gates can stand first and all free gates after `g`, so the earliest turn is that count plus one. The same from the other side gives `n` minus the forced-after count. Keep a bit set of ancestors for each gate: in topological order, OR the set of `u` and the bit of `u` into `v`. Do the reverse for descendants. With 64 bits in a word this is fast enough.

## Writing The Solution

Read the input, call `turnRange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:earliest-and-latest-gate-turn-run]]

The time complexity is O(n + m + n · m / 64) and the extra space is O(n^2 / 64).

Common mistake: using the longest chain, or adding counts along the rules.

**A position range in a partial order is decided by what is forced before and after.**
