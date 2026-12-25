## Problem

**Colour the blank houses so there are exactly `t` blocks, at the least cost.**

```text
Input     Output
4 2 2     6
0 0 2 0
3 5
4 1
9 9
6 2
```

The colours 1, 2, 2, 2 give the blocks {1} and {2, 2, 2}. Only blank houses are paid: 3 + 1 + 2 = 6.

## Understand The Problem

- A block ends where the next house has another colour.
- Painted houses cannot change and cost nothing.
- Exactly `t` is required, so both fewer and more are wrong.

> **Note:** The cost of house `i` depends on its colour only, but the block count depends on the neighbour.

## Coming Up With The Solution

### Example 1: a cheap colour now, a saving later

Take 2 blank houses with 3 colours and `t = 1`. House 1 costs 1, 2 and 9. House 2 costs 9, 2 and 9. Colour 1 is cheapest for house 1, but one block then costs 10. Colour 2 for both costs 4.

**Why this example?** It shows that keeping only the cheapest last colour throws away the right answer.

### Brute force

Try every colour on every blank house. With 20 colours and 100 houses that is 20^100 lanes.

### Optimal

Let `best[g][c]` be the least cost so far with `g` blocks when the last house has colour `c`. For the next house, either keep colour `c` and `g`, or come from another colour with `g - 1` blocks. For the second way you only need the smallest and second smallest value of row `g - 1`. A painted house allows only its own colour and costs 0. The work is O(n · t · m), about 200000 steps.

## Writing The Solution

Read the input, call `minCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-diwali-lane-colour-blo-run]]

The time complexity is O(n · t · m) and the extra space is O(t · m).

Common mistake: taking the minimum over all block counts up to `t` instead of exactly `t`.

**When a rule counts groups, put the group count and the last choice in the state.**
