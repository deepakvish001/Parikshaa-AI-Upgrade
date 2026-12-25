## Problem

**Strike every ledger line that clashes with the kept ones, and tell for each ornament whether it is proved pure, proved mixed, or unknown.**

```text
Input   Output
3 4     1
110 1   MPP
011 0
101 0
001 0
```

The first two lines add up to the group of ornaments 1 and 3 with an odd count, so the third line, which says even, is struck.

## Understand The Problem

- A result is only the parity of the number of mixed ornaments.
- A repeated true line is kept, not struck.
- A struck line is never used again.

> **Note:** Adding two lines means XOR of the groups and XOR of the results.

## Coming Up With The Solution

### Example 1: three ornaments

Lines `111` odd, `011` even and `001` odd. Adding the first two gives ornament 1 odd, so it is mixed. The third says ornament 3 is mixed, and then ornament 2 is mixed.

**Why this example?** Ornament 1 is proved although no single line names it alone.

### Brute force

Try all 2^n choices for every line. With 60 ornaments that never ends.

### Optimal

Write each line as a bit mask with its result. Keep at most one stored mask for each highest bit. Reduce a new line by the stored ones. If something is left, store it. If nothing is left and the result is 1, strike it. At the end, clear from each stored mask the bits that have their own stored mask. An ornament is settled exactly when its mask then holds only that bit.

## Writing The Solution

Read the input, call `readLedger`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:assay-ledger-odd-even-mixed-run]]

The time complexity is O(m · n) and the extra space is O(n).

Common mistake: checking for single ornament masks before the back reduction.

**Linear facts modulo two need a basis, then a full reduction.**
