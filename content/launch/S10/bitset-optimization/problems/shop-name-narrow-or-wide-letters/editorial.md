## Problem

**Pick one of two widths for every letter so the total is as close to g as possible.**

```text
Input   Output
4 21    20
3 5
4 4
7 2
6 9
```

The narrow styles add to 15, and the extras available are 2, 0, 5 and 3. The sum 5 gives 20 and the sum 7 gives 22. Both are one away from 21, so 20 wins.

## Understand The Problem

- Every letter must be painted, so no letter can be left out.
- The total may pass g; only the distance matters.
- Up to 1000 letters of width 1000 give totals up to a million.

> **Note:** A choice between two widths becomes a choice between taking and not taking the difference.

## Coming Up With The Solution

### Example 1: three letters with a gap in the totals

Take widths (4, 6), (5, 5) and (1, 8). The base is 4 + 5 + 1 = 10 and the extras are 2, 0 and 7. The totals are 10, 12, 17 and 19. For g = 15 the answer is 17.

**Why this example?** The best total is above g, so looking only below g would give 12.

### Brute force

Keep a set of all totals and extend it letter by letter. With a million possible totals and 1000 letters this is about a billion steps.

### Optimal

Add the narrower width of every letter into a base. Each letter then adds 0 or its difference d. A bitset holds the reachable extras, and `reach |= reach << d` handles one letter in S / 64 word operations. Finally search outwards from g minus the base, looking at the smaller side first.

## Writing The Solution

Read the input, call `bestWidth`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shop-name-narrow-or-wide-lette-run]]

The time complexity is O(n · S / 64) and the extra space is O(S / 64).

Common mistake: widening letters greedily while they fit. One early wide letter can block the exact total.

**Two choices per item is a plain subset sum once the smaller one is taken for free.**
