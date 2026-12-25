## Problem

**Add the codes of all end bins, where a code is the digits read from bin 1 down to the end bin.**

```text
Input       Output
5           1026
4 9 0 5 1
2 3
4 5
0 0
0 0
0 0
```

The paths to the end bins spell 495, 491 and 040. Their sum is 1026.

## Understand The Problem

- `left[i]` and `right[i]` tell which bins hang below bin `i`.
- Only a bin with both values `0` ends a code.
- The answer is taken modulo `1000000007`, because codes can have thousands of digits.

> **Note:** Lower bins can have smaller numbers, so you cannot simply loop from 1 to n. Start at bin 1 and follow the links.

## Coming Up With The Solution

### Example 1: a small fork

Take bin 1 with digit 2, a left bin with digit 3 and a right bin with digit 8. The number at bin 1 is 2. Going left gives 2 × 10 + 3 = 23. Going right gives 2 × 10 + 8 = 28. Both are end bins, so the answer is 51.

**Why this example?** The digit 2 is part of both codes, but it is read only once. That is the saving we want.

### Brute force

Start at every end bin, walk up to bin 1 and write its code. A long line with many end bins near the bottom repeats the same digits again and again, about n² steps.

### Optimal

Neighbouring paths share their upper part, so carry the number downwards. For a bin below, the new number is the old one times 10 plus its digit. Take the remainder after every step. Keep a stack of bins with the number above each one. When a bin has no bin below, add its number to the total. Each bin is handled once. A stack of your own is safe even when the tree is one long line.

## Writing The Solution

Read the input, call `codeTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-post-office-bin-codes-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding the number at a bin that has only one child. That bin is in the middle of a path, not at its end.

**Carry what the path says downwards, and collect it only at the leaves.**
