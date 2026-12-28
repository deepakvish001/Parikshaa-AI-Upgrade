## Problem

**Find the least cost of turning one pattern of heaps into the other, with the distance as the price and with its square as the price.**

```text
Input         Output
2             2.000000 2.645751
2 2           1.000000 1.000000
5.000 1.000
1 3
6.000 2.000
1 1
2 1
0.000 2.000
1 1
1.000
5
```

Sorted, the first side has 0.75 at 1 and 0.25 at 5, the second 0.5 at 2 and 0.5 at 6. The cuts are 0.5, 0.75 and 1, with gaps 1, 5 and 1.

## Understand The Problem

- Each side is divided by its own total, so the totals may differ.
- One heap can be split between several targets.
- Heaps with weight 0 are allowed and must not matter.

> **Note:** The same plan is best for both prices. Only the sum at the end differs.

## Coming Up With The Solution

### Example 1: three heaps to one

Heaps at 0, 4 and 10 with weights 1, 2 and 1 go to a single place at 4. The shares are 0.25, 0.5 and 0.25 and the gaps 4, 0 and 6. W1 = 1 + 0 + 1.5 = 2.5. W2 is the root of 4 + 0 + 9 = 13, which is 3.605551.

**Why this example?** The means are 4.5 and 4, only 0.5 apart, while the powder has to travel 2.5 on average.

### Brute force

Break both sides into equal grains, sort them and pair them in order. With totals in the millions the number of grains is far too large.

### Optimal

If two paths cross, swapping their targets never costs more, for the distance and for its square. So the powder keeps its order, and the plan is fixed. Sort each side and build the running sums. Put the steps of both into one sorted list of cuts. Between two cuts all powder comes from one x and goes to one y, and `searchsorted` finds both. Add share times gap, and share times gap squared.

## Writing The Solution

Read the input, call `shift_cost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: Sorting the positions and not the weights with them. The answer looks sensible and is wrong.

**On a line, sorting is the whole plan.**
