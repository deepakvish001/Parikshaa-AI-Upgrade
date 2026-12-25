## Problem

**Count the ways to colour the empty beds of a ring so that neighbours differ.**

```text
Input   Output
9 3 4   12
1 1
3 1
4 2
7 2
```

The planted beds cut the ring into four gaps of lengths 1, 0, 2 and 2. Their ways are 2, 1, 2 and 3, and the product is 12.

## Understand The Problem

- A planted bed separates the gap before it from the gap after it.
- The gap after the last planted bed wraps around to the first one.
- With no planted bed the whole ring is one special case.

> **Note:** The ring can be huge, but only the gaps matter, and there are at most as many gaps as planted beds.

## Coming Up With The Solution

### Example 1: one short gap with equal ends

Let both ends have colour A and there be 2 empty beds with 4 colours. The first bed has 3 choices. The second must differ from the first and from A, so it has 2 choices. That is 6 ways. The formula gives (3^3 - 3) / 4 = 6.

**Why this example?** It shows that equal ends and different ends give different counts for the same length.

### Brute force

Try all colours in all empty beds. With a billion beds this is hopeless, and even a bed by bed table needs a billion steps.

### Optimal

In a row of L beds between two fixed colours, each bed has k - 1 choices after its left neighbour, but the last one must also differ from the right end. Removing the bad cases again and again, which is inclusion-exclusion on the last bed, gives the closed formulas in the hints. Sort the planted beds, take each neighbouring pair on the ring and multiply. A gap of length 0 gives 0 for equal colours, so clashes need no extra check. With no planted bed use (k-1)^n + (-1)^n (k-1).

## Writing The Solution

Read the input, call `countPlantings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pond-ring-beds-half-planted-run]]

The time complexity is O(m log n) and the extra space is O(m).

Common mistake: forgetting the gap that goes from the last planted bed back to the first.

**Fixed places cut a counting problem into independent pieces.**
