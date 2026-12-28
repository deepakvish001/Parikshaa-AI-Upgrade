## Problem

**Run a two-layer network on a batch and return the mean loss with the gradient of all four parameter arrays.**

```text
Input     Output
1         0.693147
2 2 3 2   0.250000 0.000000 0.500000
1 2       -0.750000 0.000000 -0.250000
2 -1      0.000000 0.000000 0.250000
1 -1 0    -0.500000 0.500000
1 0 -1    0.000000 0.000000
0 0 1     0.500000 -0.500000
1 0       0.000000 0.000000
2 0
2 1
0 3
0 1
```

The gradient at the scores is a quarter up and a quarter down in each row. Unit 1 is awake in both rows, unit 3 only in row 2, unit 2 never.

## Understand The Problem

- Each gradient has the shape of its own array.
- The mean enters once, at the scores, and flows back with everything else.
- A unit that sleeps in a row learns nothing from that row.

> **Note:** `dW2` needs the hidden outputs `H`, and the gate needs `Z`. The way forward must therefore keep both.

## Coming Up With The Solution

### Example 1: one row, one hidden unit

Take x = 2, `W1` = 1, `b1` = 0, `W2` = (1, 1), `b2` = (0, 0), y = 0. The unit gives 2 and the scores are 2 and 2, so the shares are 0.5. The gradient at the scores is (-0.5, 0.5). `dW2` is (-1, 1). At the unit -0.5 + 0.5 = 0 arrives, so `dW1` is 0.

**Why this example?** It shows that an awake unit can still get 0 when its two pulls cancel.

### Brute force

Follow a tiny move of each weight on its own through the network. That repeats the same tail of the network for every weight.

### Optimal

Go forward and keep `Z` and `H`. At the scores the gradient is the shares minus 1 at the right kind, over $n$. The second layer gives $H^\top dS$, the column sums, and $dS\, W_2^\top$ for the units. Multiply by the gate $Z > 0$. The first layer repeats the same three formulas with `X`.

## Writing The Solution

Read the input, call `full_return`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · h · (d + k)) and the extra space is O(n · (h + k)).

Common mistake: Dividing by $n$ in every layer. The gradient that arrives has been averaged already, so the first layer would learn $n$ times too slowly.

**Each box needs only what comes back from the next box and what it saw on the way there.**
