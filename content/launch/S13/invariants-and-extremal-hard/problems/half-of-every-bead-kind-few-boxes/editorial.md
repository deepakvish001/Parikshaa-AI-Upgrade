## Problem

**Choose at most `⌊(n + d) / 2⌋` boxes that hold at least half of every kind of bead.**

```text
Input   Output
5 2     3
5 1     2 3 5
4 5
0 1
1 5
3 0
```

At most 3 boxes fit. Boxes 2, 3 and 5 hold 4 + 0 + 3 = 7 of 13 and 5 + 1 + 0 = 6 of 12, both at least half.

## Understand The Problem

- Whole boxes only.
- Half is needed for each of the `d` kinds at the same time.
- Any choice within the limit is accepted.

> **Note:** Compare twice the chosen sum with the total, so odd totals cause no trouble.

## Coming Up With The Solution

### Example 1: one kind, two cut boxes

One kind, boxes 3 and 9, half of each: 1.5 + 4.5 = 6. Raise the first by 3 parts for every 1 part we lower the second: 3 · 3 = 9 · 1, so the total stays. The first reaches 1 when the second is at 1/3: 3 + 3 = 6. Now one box is full and only one is cut.

**Why this example?** One dependence turns two cut boxes into one, and the total never moves.

### Brute force

All groups of 10000 boxes are 2^10000. Greedy choices fail when kinds sit in different boxes.

### Optimal

Let `x_i` be the part taken of box `i`, at first 1/2 each. Any `d + 1` cut boxes are vectors in `d` dimensions, so some combination of them is zero. Move along it until a part hits 0 or 1. In the end `f ≤ d` boxes are cut. Full and cut boxes hold at least half. The parts `1 - x_i` also give exactly half, so empty and cut boxes do too. The smaller group has at most `(n - f) / 2 + f ≤ (n + d) / 2` boxes. Solve the small equations with the largest pivot; the sums are whole numbers, so tiny errors do not matter.

## Writing The Solution

Read the input, call `pickBoxes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:half-of-every-bead-kind-few-bo-run]]

The time complexity is O(n · d^3) and the extra space is O(n · d).

Common mistake: always taking the full boxes. There may be more of them than empty ones.

**Push a fractional solution to a corner, and few fractions remain.**
