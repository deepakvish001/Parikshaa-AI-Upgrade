## Problem

**Choose exactly k spells of lo to hi days with the largest total, and print them.**

```text
Input           Output
6 2 2 3         15
4 5 -6 3 3 -2   1 2
                4 5
```

The two good pairs of days are 1-2 and 4-5; the bad day 3 is skipped.

## Understand The Problem

- A spell has between `lo` and `hi` days.
- Spells may touch but not overlap.
- `-1` alone means the spells do not fit.

> **Note:** Many plans can tie, so any best one is accepted.

## Coming Up With The Solution

### Example 1: all days equal

Take 4 days of profit 0 and k = 2 with lengths 1 to 4. At fee 0 the fewest plan has 0 spells and the most plan has 4 single days. After day 2, both plans are free and the bigger one is ahead by 2 spells. So take its first 2 spells.

**Why this example?** Ties are exactly where the plain trick gives the value but no plan.

### Brute force

A table over count and days takes about k times n times the length range, hopeless for 50000.

### Optimal

The best total is concave in k, so binary search a fee per spell. For a fee, a prefix DP with a window maximum over starts lo to hi days back is linear. At the smallest fee whose fewest count is at most k, rebuild the fewest plan A and the most plan B. Let d be k minus the size of A. If spell t = i + d of B lies inside spell i of A, take B before it, then one spell from B's start to A's end, then the rest of A; both lengths stay legal. Otherwise there is a day free in both where B has d more finished spells: take B before it and A after.

## Writing The Solution

Read the input, call `hireSpells`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:list-the-k-tractor-hire-spells-run]]

The time complexity is O(n log S), S is the range of the fee and the extra space is O(n).

Common mistake: Printing whatever plan the last DP run produced; its count can differ from k.

**Two optimal plans at one price can be cut and joined to give any count between.**
