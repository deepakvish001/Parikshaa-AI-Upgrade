## Problem

**Move every weight with a step built from its own earlier steps and gradients, and measure how far it walked.**

```text
Input      Output
1          11.0000000
1 1 1      1.0000000
0 1 1e-6
10
-1000
```

No step was made before, so the top of the fraction is the root of `a`, which is 1. The bottom is the size of the gradient, 1000. The gradient cancels and the move is 1.

## Understand The Problem

- `a` belongs to the squared steps, `b` to the squared gradients.
- The move goes against the gradient; the distance adds its size without the sign.
- A weight with a zero gradient does not move, but both averages still fade.

> **Note:** `a` also starts the walk. With `a` = 0 the first move would be 0, and so would every later one.

## Coming Up With The Solution

### Example 1: the same road in two units

Take `rho` = 0, `a` = 4, `b` = 0.01, gradient 5. The move is -2 · 5 / sqrt(25.01) = -1.9996 metres. In half metres the gradient is 2.5, `a` = 16 and `b` = 0.0025: the move is -4 · 2.5 / sqrt(6.2525) = -3.9992 half metres, the same place.

**Why this example?** It shows that the rule does not care in which unit the weight is written.

### Brute force

Take each weight alone through all steps. With 10 million weight steps, plain Python needs many seconds.

### Optimal

The order inside a step decides everything. First `E`, because the move wants this gradient in it. Then the move, with the old `D`. Then `D`, because it needs the new move. Each line works on whole arrays, so only the steps are looped over.

## Writing The Solution

Read the input, call `train`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T · d) and the extra space is O(d).

Common mistake: Working out the move with the old `E`. In step 1 that is 0, and a large gradient over a tiny `b` gives a giant jump.

**Update a value just before it is first needed, and no earlier than its parts exist.**
