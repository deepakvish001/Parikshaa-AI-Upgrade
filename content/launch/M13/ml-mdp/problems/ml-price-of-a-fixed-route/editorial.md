## Problem

**Find, for every stop and sheet, the expected discounted total when the driver follows the fixed rule book.**

```text
Input                  Output
1                      11.333333 2.000000
3 2 2 0.500000         14.666667 2.000000
0 0 1                  0.000000 0.000000
0.8000 0.2000
1.0000 0.0000
0.5000 0.5000
0.0000 1.0000 0.0000
0.0000 1.0000 0.0000
1.0000 0.0000 0.0000
0.0000 0.0000 1.0000
0.0000 0.0000 1.0000
0.0000 0.0000 1.0000
5 0
0 5
9 1
20 0
0 0
0 0
```

Stops 0 and 1 lead to each other, so each price needs the other one. The numbers 34/3 and 44/3 are the only pair that fits both.

## Understand The Problem

- The chances of the rule book mix the lanes, both in where the van goes and in what is written.
- End stops get an empty row, whatever the old book says there.
- The sheets share the same roads, only the written numbers differ.

> **Note:** With `gamma` 1 the system still has one answer, because the van surely reaches an end stop. Without the empty rows it would have none.

## Coming Up With The Solution

### Example 1: a van that tries again

A trip writes 2. With chance 0.75 the van is back at the same stop, with 0.25 the day ends, `gamma` 1. The price obeys V = 2 + 0.75 V, so 0.25 V = 2 and V = 8.

**Why this example?** A price that needs itself is no circle: it is one equation with one unknown.

### Brute force

Start from 0 and look one trip ahead until nothing changes. With `gamma` 0.99999 that needs more than a million rounds.

### Optimal

Mix `P` and `R` with `pi` to get the average moves and the average pay, and clear the rows of end stops. Now prices = pay + `gamma` × moves × prices. Bring the prices to one side and solve the system once with all sheets as columns. For 130 stops that takes about a millisecond.

## Writing The Solution

Read the input, call `route_price`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(S * A * S + S^3) and the extra space is O(S * A * S).

Common mistake: Lowering `gamma` a little so that nothing can go wrong. A day of 10,000 trips then loses a large part of its price.

**A fixed policy turns the prices into plain linear equations: solve them, do not wait for them.**
