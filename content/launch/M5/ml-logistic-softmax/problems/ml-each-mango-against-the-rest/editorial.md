## Problem

**Train one yes/no model for each kind of mango with full gradient steps, then name the kind with the best score for each new mango, or say unknown.**

```text
Input            Output
1                1 2.250000000
4 1 2 3 1 1.00   2 0.375000000
1.000 1          1 0.187500000
2.000 1
-1.000 2
-2.000 2
3.000
-0.500
0.250
```

After one step the two models have the weights 0.75 and -0.75 and base 0. The clue 3 gives kind 1 the score 2.25.

## Understand The Problem

- Each model sees all mangoes; only its yes/no list is its own.
- A score below 0 is a chance below one half, a no.
- Kinds that nobody noted all have the same model, so their scores tie.

> **Note:** Two models may both say yes. Then the larger score decides, although the models never saw each other's scores.

## Coming Up With The Solution

### Example 1: three kinds on one line

The mangoes lie at -2 (kind 1), 0 (kind 2) and 2 (kind 3). After one step of rate 1 the bases are all -0.5 / 3 and the weights are -2 / 3, 0 and 2 / 3. At the point 0 all scores are -0.166667, so the answer is unknown, although a mango of kind 2 lies right there.

**Why this example?** The kind in the middle is hard for this method: one weight cannot say "neither left nor right".

### Brute force

One model at a time with loops over mangoes and clues. At the limits these are over a hundred million small steps, far too many for plain Python.

### Optimal

Compare the column of kinds with the row 1 to $K$: a table $Y$ of shape `(n, K)`. Put a column of ones before the clues and keep the models as columns of a matrix $W$. One step is `P = sigmoid(A @ W)` and `W -= rate * A.T @ (P - Y) / n`. For new mangoes take the row maximum, mark the scores close to it, and `argmax` on the marks gives the first one. Put 0 where the maximum is negative.

## Writing The Solution

Read the input, call `sort_mangoes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n d K steps) and the extra space is O((n + m) K).

Common mistake: Using shares that add up to 1. Then a yes for one kind pushes the others down, and "all say no" cannot happen.

**One question per kind, one column per question, and the best score answers.**
