## Problem

**Read the log once, update Naina's table and the table of the twin named by the coin, and report the twins' tables and how much more Naina expects.**

```text
Input         Output
1             0.000000 2.000000 0.000000 2.000000 1.750000
3 2 5         4.000000 -2.000000 4.000000 0.000000 2.000000
0.5 0.5       0.000000 0.000000 0.000000 0.000000 0.000000
1 0 8 -1 0
1 0 8 -1 1
0 1 2 1 0
1 1 -4 -1 0
0 1 2 1 1
```

Cave 0 has 2 in both notebooks of the twins, so their average is 2. Naina has 3.75 there, a gap of 1.75.

## Understand The Problem

- One row changes Naina's table and exactly one twin's table.
- The other twin's table is only read, at one place.
- `-1` means that nothing comes later, not a cave.

> **Note:** The twins can also be a little too low, because the rope that is best for one need not be best in truth. Too low is less harmful here, as nobody chases a rope for its luck.

## Coming Up With The Solution

### Example 1: one row where the twins disagree

In cave 1 Aman has 9 and 3, Bela has 2 and 5. The coin is 0, the gold is 1, $\gamma$ is 1. Aman chooses rope 0. Bela gives it 2, so the target is 3. With his own price the target would be 10, and with Bela's best rope 6.

**Why this example?** All three numbers differ, so each wrong reading of the rule shows at once.

### Brute force

Keep the scores in dictionaries and search all ropes of the next cave for every row. The cost is `n` times `A`, about 200,000 steps, which is fine.

### Optimal

Keep the twins in one array of shape `(2, S, A)`. For each row the index `c` learns and chooses, and `1 - c` prices the chosen rope. Update Naina with her own maximum. Skip the later part when the player is out. At the end average the twins' tables and only then take the maximum along the ropes.

## Writing The Solution

Read the input, call `twin_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n A) and the extra space is O(S A).

Common mistake: Using the largest score of the other notebook. Then the other twin both chooses and prices, and the scores are too high again.

**Never let the same lucky numbers choose a move and judge it.**
