## Problem

**Run rows forwards through a stack of coupling layers with their log-determinant, and run other rows exactly backwards.**

```text
Input         Output
1             1.000000 6.297443 0.500000
1 1 2 1 0.5   1.000000 1.213061
0 0
0 0
50 50
0 2
0 0
0 1
1 2
1 5
```

Coordinate 1 is scaled by e to the 0.5 and shifted by 3. The way back takes off the shift 3 and then the same scale.

## Understand The Problem

- `X` goes forwards and `Y` goes backwards; they are different rows.
- Watching and moving swap from one layer to the next.
- `logdet` is summed over all layers, and only over moving coordinates.

> **Note:** The tanh never has to be inverted. Only the simple scale and shift are undone.

## Coming Up With The Solution

### Example 1: two numbers, two layers

Take cap 1, no scales, and shifts equal to the watching number. From (2, 3), layer 0 keeps 2 and makes 3 + 2 = 5. Layer 1 keeps 5 and makes 2 + 5 = 7, so the result is (7, 5). Backwards, layer 1 gives 7 - 5 = 2, and then layer 0 gives 5 - 2 = 3.

**Why this example?** Trying to undo layer 0 first gives 5 - 7 = -2, which shows that the order matters.

### Brute force

For each row, layer and moving coordinate, add the watching numbers in a loop. With 3000 rows of 20 numbers and 12 layers that is several million slow steps.

### Optimal

Set the moving columns to 0 with a mask and multiply the whole batch by `S` and `T`. Blank the log scale and shift of the watching columns, so scale 1 and shift 0 leave them alone. Forwards, multiply, shift and add the log scales to `logdet`. Backwards, use the same helper on the current rows, from the last layer to the first.

## Writing The Solution

Read the input, call `run_stack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m) L d^2) and the extra space is O((n + m) d).

Common mistake: Forgetting to blank the log scales of the watching coordinates. The rows may still look right while `logdet` is wrong.

**What a layer leaves alone is the key that opens it again.**
