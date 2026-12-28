## Problem

**Repair the cell so that both of its states follow the formulas.**

```text
Input             Output
1                 0.440565 1.380797
1 1 1 1
1.0
0.0
2.0
0.0 0.0 1.0 0.0
0.0 0.0 0.0 0.0
0.0 0.0 0.0 0.0
```

The cell becomes 1.380797; the hidden state is half of its tanh, not half of the cell itself.

## Understand The Problem

- One matrix product makes the numbers for all four parts.
- Three parts go through the sigmoid; only the content goes through tanh.
- The hidden state uses the new cell state.

> **Note:** Order mistakes like this one happen when weights move between libraries. The shapes agree, so only a comparison of numbers finds them.

## Coming Up With The Solution

### Example 1: a check by hand

One word with `a` = (0, 0, 3, -3) and an old cell of 2. The cell is 1 + 0.5 times 0.9951 = 1.4975. The output gate is 0.0474, so the hidden state is 0.0474 times 0.9048 = 0.0429. The broken program reads -3 as the content and 3 as the gate: its cell is 0.5025.

**Why this example?** The last two parts have opposite signs, so a swap shows at once.

### Brute force

Write the formulas number by number in loops. It is slow, but good for checking a fast program on small input.

### Optimal

Two repairs are enough. The third part is the content and the fourth is the output gate, so the names at the cut must stand in that order. And the hidden state is the output gate times tanh of the cell, which keeps it between -1 and 1.

## Writing The Solution

Read the input, call `read_notes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n T k (d + k)) and the extra space is O(n k).

Common mistake: Stopping after the first repair. The numbers above 1 disappear with tanh, but the swapped parts are still there.

**Good shapes prove nothing; test one step by hand.**
