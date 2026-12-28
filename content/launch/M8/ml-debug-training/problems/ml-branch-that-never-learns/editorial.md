## Problem

**Repair the backward pass of a small network whose rounds add to the hidden numbers and share one matrix.**

```text
Input           Output
1               1.00000000 0.64420638
1 1 1 1 1 0.1   0.20000000
1 1             0.00000000
0               1.00000000
0
1
```

With B = 0 the only way from A to the guess is the straight one, and its slope is -2. The program as found loses that way, so A stays at 0.

## Understand The Problem

- The first line of a case holds the losses, so slow learning is visible there.
- `H[i]` has two uses in a round, and `B` has one use in each round.

> **Note:** Nothing crashes, because every partial slope has the right shape. Only a numeric check shows it.

## Coming Up With The Solution

### Example 1: one number, two ways

Take h = 0.5, B = 1, one round, and guess = h + tanh(h). A nudge of h moves the guess by 1 on the straight way and by 1 - tanh(0.5)² = 0.786 through tanh: 1.786 in all. The program as found says 0.786.

**Why this example?** It holds both ways in one line.

### Brute force

For each weight, carry its effect forward through the whole network. That is one full pass for every weight, 300 passes for a step at the largest size.

### Optimal

Walk back once. For round i, `inner` is the slope at the input of tanh. B gets `H[i].T @ inner` from **every** round, so these are added up from zero. `H[i]` gets back what stood at `H[i+1]`, unchanged, plus `inner @ B.T`.

## Writing The Solution

Read the input, call `gradients`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(steps · n · k · (d + rounds · k)) and the extra space is O(n · k · rounds).

Common mistake: Repairing only the straight way. With one round all slopes are then right, and the lost shares of B stay hidden until someone sets two rounds.

**Count the uses of each number; its slope has just as many parts.**
