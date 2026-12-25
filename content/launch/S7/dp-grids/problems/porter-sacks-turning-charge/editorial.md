## Problem

**Find the cheapest walk when every change of direction is charged.**

```text
Input   Output
2 3 5   9
1 1 1
9 2 1
```

The walk right, right, down uses squares costing 4 and turns once, so it costs 9. The others turn more or use the square with 9.

## Understand The Problem

- The walk goes only right or down, one square at a time.
- `crowd` is paid on every square, the first and the last too.
- `turn` is paid each time the direction changes.

> **Note:** The very first step has no earlier direction, so it is never a turn.

## Coming Up With The Solution

### Example 1: a cheaper arrival that turns out worse

A walk can reach a square cheaply by moving right, or a little dearer by moving down. If it must go down next, the dearer one does not pay a turn and may win. So one number per square is not enough.

**Why this example?** It shows that the direction is part of the situation, not just the square.

### Brute force

Try every walk and add the costs and turns. With 300 rows and columns there are far too many walks to try.

### Optimal

Keep two values for every square: the cheapest arrival by a down step and by a right step. A down arrival comes from the square above: either it also moved down, or it moved right and now pays `turn`. A right arrival is the same from the left square. Add the crowd cost of the square. At the end take the smaller value. Each row needs only the one before it, so two arrays of length `m` are enough.

## Writing The Solution

Read the input, call `cheapestCarry`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:porter-sacks-turning-charge-run]]

The time complexity is O(n · m) and the extra space is O(m).

Common mistake: keeping one best cost and its direction per square, which throws away an arrival that saves a turn later.

**When the next step's price depends on the last move, put the move in the state.**
