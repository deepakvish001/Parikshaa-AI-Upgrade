## Problem

**Count the first moves that leave the other player in a losing position.**

```text
Input     Output
4         3
4 6 9 5
```

In sample 1 the values are 2, 3, 2 and 1 and their XOR is 2, so three dimmers have a level of the wanted value within reach.

## Understand The Problem

- Each dimmer is its own small game.
- A position is lost for the mover exactly when the XOR of all Grundy values is 0.
- Levels are far too large to build any table.

> **Note:** A winning move must change one dimmer to a level whose value is its old value XOR the total. That value may be larger than the old one.

## Coming Up With The Solution

### Example 1: a move that raises a value

Take levels 3 and 12. Their values are g(3) = g(1) = 0 and g(12) = 6, so the total is 6. Dimmer 3 wants value 6, but it can only go to 2, so it gives nothing. Dimmer 12 wants value 0. Levels of value 0 are 1, 3, 7, 15, and only 7 lies between 6 and 11. So the only winning move is 12 to 7.

**Why this example?** It shows that the levels of one value are spread out and easy to list.

### Brute force

Compute Grundy values with mex up to the largest level and try every move. Levels up to 10^18 make this impossible.

### Optimal

Printing small values shows g(x) = x/2 for even x and g(x) = g((x-1)/2) for odd x. So the levels with value h are 2h, then 4h+1, 8h+3 and so on: each is one more than twice the one before. Add 1 and they are (2h+1) times a power of two. The allowed new levels plus 1 run from x - x//2 + 1 to x, a range too narrow to hold two of these. Start at 2h+1, double until it reaches the lower end, and count it if it is not above x.

## Writing The Solution

Read the input, call `winningMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dimmer-duel-winning-first-move-run]]

The time complexity is O(n log A) and the extra space is O(1) besides the input.

Common mistake: counting only moves to a smaller Grundy value, as in plain Nim.

**Find the pattern of the values, then ask which positions have a given value.**
