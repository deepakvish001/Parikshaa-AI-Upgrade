## Problem

**Lay one new cable so that as few cables as possible are vital.**

```text
Input   Output
6 6 3   0
3 5 6
1 2
2 3
3 1
2 4
4 5
1 6
```

In sample 1 the loop 1-2-3 is safe. Cables 2-4, 4-5 and 1-6 each cut off a dish. A cable from 5 to 6 puts all three on one loop, so the answer is 0.

## Understand The Problem

- A cable on a loop is never vital.
- A cable on no loop (a bridge) is vital only with dishes on both sides.
- A new cable between two rooms makes every cable on their old route safe.

> **Note:** Parallel cables form a loop, so skip only the cable you came by.

## Coming Up With The Solution

### Example 1: a path with a dead arm

Take rooms 1-2-3-4 in a line with dishes at 1 and 3, and room 5 hanging from 2. The vital cables are 1-2 and 2-3. The cable 3-4 and the cable 2-5 lead to no dish. A new cable from 1 to 3 gives 0.

**Why this example?** It has bridges that do not matter next to bridges that do.

### Brute force

Try every new cable and then cut every old one. With 50000 rooms there are over a billion new cables to try, so it cannot run.

### Optimal

One DFS gives the low values, so we know the bridges, and it counts the dishes below each room. A bridge is vital when the count below is more than 0 and less than `k`. Give vital bridges length 1 and all other tree cables length 0. The longest path in this tree is what one new cable can fix. Subtract it from the number of vital bridges.

## Writing The Solution

Read the input, call `vitalLinks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-cable-fewest-vital-dish-li-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: measuring the longest path over all bridges, also the ones that lead to no dish.

**Count what matters first, then fix the longest chain of it.**
