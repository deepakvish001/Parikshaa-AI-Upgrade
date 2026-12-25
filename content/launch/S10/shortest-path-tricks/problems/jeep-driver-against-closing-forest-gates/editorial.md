## Problem

**Find the shortest time the driver can guarantee against a gatekeeper with K gates to shut.**

```text
Input   Output
4 5 1   5
1 2 1
2 4 1
1 3 3
3 4 3
2 3 1
```

In sample 1 the gatekeeper shuts the gate towards village 2 at the start. The driver still needs only 3 + 2 minutes.

## Understand The Problem

- Gates shut at one visit open again when the jeep leaves.
- The K gates are a total for the whole trip.
- `-1` means he can force the driver to be stuck.

> **Note:** The gatekeeper may keep gates for later, so how many he uses at a village is his choice.

## Coming Up With The Solution

### Example 1: two roads now, or one later

Village 1 has three roads to village 2 taking 1, 1 and 2, village 2 has roads to village 3 taking 1 and 50, and K is 2. Shutting both short roads at village 1 gives 2 + 1 = 3. Keeping one gate gives 1 at village 1 and then 50 at village 2, so 51.

**Why this example?** The best moment to use the gates is not the first one.

### Brute force

Recompute all values over and over until they stop changing. On a long line this takes thousands of sweeps.

### Optimal

Let `value[k][u]` be the guaranteed time from u when k gates are left. If he shuts j gates, the driver takes the (j+1)-th smallest `w + value[k−j][v]`. He takes the largest of these over j. For j ≥ 1 the values come from lower layers, so they are known: together they are a floor for u. For j = 0 the driver takes the best road inside the same layer. So the value of u is the larger of the floor and the usual shortest path step, and Dijkstra from n computes it, with `max(floor, d + w)` as the new time.

## Writing The Solution

Read the input, call `guaranteedTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jeep-driver-against-closing-fo-run]]

The time complexity is O(K² · m log m + K · m log m) and the extra space is O(n · K + m).

Common mistake: letting the same K gates be used again at every village.

**An opponent with a budget adds the budget to the state, and lower budgets become constants.**
