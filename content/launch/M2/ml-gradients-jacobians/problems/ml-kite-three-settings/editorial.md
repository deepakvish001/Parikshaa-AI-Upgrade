## Problem

**For each kite give the table of slopes of its position, the move that the table predicts for a change, and how far that lands from the truth.**

```text
Input            Output
1                0.000000 0.000000 1.745329 1.000000 0.000000 0.000000 0.000000 1.745329 0.000000
2                0.000000 2.000000 0.000000 0.000000
100 0 0 2 0 0    0.000000 0.000000 1.745329 1.000000 0.000000 0.000000 0.000000 1.745329 0.000000
100 0 0 0 0 10   17.453293 0.000000 0.000000 1.521799
```

At 100 m of level string one degree moves the kite 1.745329 m, so 10 degrees are predicted as 17.45 m in a straight line, 1.52 m off the real curve.

## Understand The Problem

- A row of `J` is one coordinate, a column is one setting.
- The miss is 0 when only the string changes, because the position grows in a straight line with `L`.
- The predicted move uses the slopes before the change only.

> **Note:** Halve the change of an angle and the miss falls to about a quarter. That is the sign of a right Jacobian.

## Coming Up With The Solution

### Example 1: a kite at 45 degrees

L = 20, u = 45, c = 0. The column of `L` is (0, 0.7071, 0.7071). The column of `u` is (0, −14.142, 14.142) times π/180, which is (0, −0.2468, 0.2468). For a change of 1 metre and 1 degree the move is (0, 0.4603, 0.9539).

**Why this example?** With compass 0 the east row is easy, and both kinds of units appear.

### Brute force

Take the kites one at a time and find each of the nine slopes by moving one setting a tiny bit. That means three more position calls for each of 4,000 kites.

### Optimal

Differentiate the three formulas by hand. A cosine turns into minus a sine, a sine into a cosine, and each angle column gets the factor π/180. Fill the nine places for all kites with whole columns, then multiply table `i` with change `i`. Compare the start plus the move with the position formula at the new settings.

## Writing The Solution

Read the input, call `kite_moves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Forgetting the units. `np.radians` inside the sines is not enough; the slope itself must be per degree as well.

**A Jacobian is a table of rates, so every column carries its own unit.**
