## Problem

**Over all k^n shelves, add up the windows of m jars that look like no other window of their shelf.**

```text
Input   Output
5 4 2   60
```

There are 32 shelves with two windows each. Only the 2 shelves of a single kind have equal windows. The other 30 give 2 each: 60.

## Understand The Problem

- A window is compared with all other windows of the same shelf, also with overlapping ones.
- The sum runs over k^n shelves, so only its remainder is printed.

> **Note:** The sum is the same as adding, for each pattern, the shelves that show it exactly once.

## Coming Up With The Solution

### Example 1: patterns of 2 jars with 2 kinds

Take n = 3, m = 2, k = 2. The patterns 00 and 11 fit onto themselves at shift 1. Pattern 00 appears once on 001 and 100, so 2 shelves. The patterns 01 and 10 have no shift; 01 appears once on 001, 101, 010 and 011, so 4 shelves. The sum is 2 · 2 + 2 · 4 = 12.

**Why this example?** Two patterns with the same shifts always give the same number.

### Brute force

There are k^n shelves, and even k^m patterns are far too many for m = 30.

### Optimal

For a pattern let c(z) be 1 plus z^p for each shift p at which it fits onto itself, and D(z) = z^m + (1 − kz) · c(z). The jars before the first appearance are counted by 1/D(z), and the jars after the last one too. So one appearance gives the coefficient of z^(n−m) in 1/D(z)^2. A recurrence with few terms finds 1/D(z). Now find all possible sets of shifts: start with all places different, choose a shift, join equal places, and read off all shifts that hold now. For m = 30 this gives 392 sets. Joined places leave k^(free places) patterns with at least these shifts; subtract the larger sets to get exactly these.

## Writing The Solution

Read the input, call `rareWindows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:honey-shelf-rare-windows-run]]

The time complexity is O(C · m^3 + C^2 + C · n · m), C is the number of possible sets of shifts (392 for m = 30) and the extra space is O(C · m + n).

Common mistake: keeping only the smallest shift and its multiples. A pattern such as `00100` also fits at shifts that are not multiples.

**Patterns that overlap themselves in the same way are one state.**
