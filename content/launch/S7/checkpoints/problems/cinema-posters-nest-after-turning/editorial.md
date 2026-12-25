## Problem

**Find the longest chain of posters where each fits strictly inside the next.**

```text
Input   Output
5       3
3 2
5 4
4 6
6 7
2 3
```

After turning, 2x3 fits in 4x5, which fits in 6x7, so 3 posters can be chained.

## Understand The Problem

- Turning swaps the two sides of a poster.
- Both sides must be strictly smaller, so equal sides never nest.
- You may pick posters in any order.

> **Note:** If P fits in Q in any turning, it also fits with both written short side first. So turning is decided once.

## Coming Up With The Solution

### Example 1: three posters with one turn

Take 6 by 1, 2 by 7 and 5 by 8. Short side first gives 1x6, 2x7 and 5x8. Each is smaller than the next on both sides, so the chain has 3. Without turning, 6 by 1 could not sit inside 2 by 7.

**Why this example?** Turning is what makes the first pair work.

### Brute force

For each poster look at all smaller ones and extend their best chain. That is about n squared over 2 checks, 5 billion for 100000 posters.

### Optimal

Write every poster short side first. Sort by short side from small to large. Now a chain is a strictly rising run of long sides. Posters with the same short side must not chain, so among them sort long sides from large to small. Then keep, for each chain length, the smallest long side that can end it, and place each new one with binary search.

## Writing The Solution

Read the input, call `longestNest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cinema-posters-nest-after-turn-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting equal short sides with long sides rising, which chains posters of the same width.

**Two dimensions become one by sorting the first and searching the second.**
