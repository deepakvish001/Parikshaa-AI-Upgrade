## Problem

**For each order size, choose how many sheds share the layers and where the cuts go, so that the order is finished first.**

```text
Input     Output
1         1 15
4 8 3 3   1 60
4 2 6 3   3 220
2 2 2 2
1 3 1 0
1 4 20
```

The best beats are 15, 12 and 10 for one, two and three sheds; they meet at 60 seconds for 4 parcels, so the fewest sheds win there.

## Understand The Problem

- A cut costs its belt time in both sheds beside it.
- The memory limit can force a cut that the times do not want.
- Only the number of parcels changes from order to order.

> **Note:** The beat need not fall with each new shed. A cut loads both of its neighbours, so with costly belts one more shed can make the beat longer.

## Coming Up With The Solution

### Example 1: times 6, 1, 6 with belt 2 at both cuts

One shed has beat 13. Two sheds: 6 + 2 = 8 and 2 + 1 + 6 = 9, so 9. Three sheds: 8, 5, 8, so 8. For 2 parcels the times are 26, 27 and 32. For 10 parcels they are 130, 99 and 96.

**Why this example?** The beats fall slowly, and each number of sheds has its own range of order sizes.

### Brute force

Try each set of cuts. With 1,000 layers there are more sets than atoms, and even 25 layers are too slow.

### Optimal

The order size does not change the best cutting for a fixed number of sheds. So find `beat[k]` once. Take the best beat of the first layers in k − 1 sheds, add one last shed, and keep the larger of the two; try every start of the last shed. A table of all loads makes each `k` one step in NumPy. Then compare (m + k − 1) · beat[k] for every order.

## Writing The Solution

Read the input, call `sheds_for_orders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(most * L^2 + q * most) and the extra space is O(L^2).

Common mistake: Taking the cutting with the shortest beat for every order. A small order never pays back the longer line.

**First the best beat for every number of sheds, then the price of the longer line.**
