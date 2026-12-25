## Problem

**Add up, over all houses in a stretch, the distance from first to last entry.**

```text
Input       Output
5 2         6
4 8 4 8 4   2
1 5
2 4
```

In 4, 8, 4, 8, 4 house 4 sits at 1, 3, 5 and house 8 at 2, 4. The spans are 4 and 2. In entries 2 to 4 house 4 appears once, so only 8 adds 2.

## Understand The Problem

- Positions are counted in the register.
- Only entries inside `l..r` matter.
- The sum can pass 32 bits.

> **Note:** First and last positions change with both ends of a question. Gaps between neighbouring entries do not change.

## Coming Up With The Solution

### Example 1: one house with three entries

Take house 6 at positions 2, 5 and 9. The span 7 is 3 + 4. When r = 5, add 3 at position 2. When r = 9, add 4 at position 5. A question from 3 sums only positions 3 onwards and gets 4, which is 9 - 5, exactly right.

**Why this example?** It shows that a gap drops out by itself when its earlier end is before l.

### Brute force

Rebuild first and last positions for every question, about a thousand million steps.

### Optimal

The span of a house is the sum of gaps between its neighbouring entries. A gap (p, r) counts for a question exactly when l <= p and the later end is inside. Answer questions in order of r. When entry r arrives, add r - p at position p. Every stored gap then ends by r, so the sum of positions l..r is the answer. A Fenwick tree does both.

## Writing The Solution

Read the input, call `totalSpan`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-to-last-complaint-span-s-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: storing the gap at position r, which counts gaps that begin before l.

**Split "last minus first" into neighbouring gaps.**
