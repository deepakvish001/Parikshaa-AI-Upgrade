## Problem

**Run inputs through frozen layers with small trained doors, and tell how much is trained and how far the output has moved.**

```text
Input          Output
1              0.400000000 3.000000000
2 1 2          2.500000000 -1.000000000
1              0.000000000 0.000000000
1.000 0.000
0.000 1.000
0.000 -1.000
1.000 1.000
0.500
-1.000
1.000 3.000
-1.000 0.000
```

The layer turns (1, 3) into (1, 2). The door makes 3 of it, then (1.5, -3), and adds it: (2.5, -1). The second input becomes (0, 0) and the door has nothing to work with.

## Understand The Problem

- A door reads `h`, the fresh output of its own layer.
- Outputs can be negative, since the sum has no relu after it.
- Drift compares two whole runs, not one door with its input.

> **Note:** With `d` 768 and `k` 16 a door has about 25,000 numbers, while a single frozen matrix here would have 590,000.

## Coming Up With The Solution

### Example 1: one number, two layers

Both layers have W = 1 and b = 0; the first door has D = 1, U = 1, the second U = 0. Input 2 becomes 2 + 2 = 4 and stays 4. The frozen network gives 2. The drift is 2, though the last door did nothing.

**Why this example?** It shows that a change made early travels through all later layers.

### Brute force

Take each input alone through all layers with plain sums, twice. It is right, but with many inputs the loops in Python take far too long.

### Optimal

Keep all inputs as rows of one matrix. For rows the product turns around: `x @ W.T + b`. Give the frozen step its own name, let the door read it and add the result to it. Run a second copy that only uses the frozen steps. Count the numbers on the way and take the largest absolute difference at the end.

## Writing The Solution

Read the input, call `through_layers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · L · d · (d + k)) and the extra space is O(n · d).

Common mistake: Passing on only the door's result. Then a new door with zeros in `U` would erase everything the network knows.

**A door adds to the signal and never replaces it, so an untrained door is no door at all.**
