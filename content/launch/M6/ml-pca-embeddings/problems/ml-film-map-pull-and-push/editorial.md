## Problem

**For films on a map, find each film's width from the wanted perplexity, then the gradient that says where the map is wrong.**

```text
Input     Output
1         0.095116
3 1 1.5   1.485360 0.003774 0.109801
0         0.909593 0.043234 -0.094017
1         1.174280 -0.047009 -0.015784
3
0 0
1 0
0 2
```

Each film has only two others, and 1.5 neighbours means one clear favourite and one weak one.

## Understand The Problem

- `X` is the data and never moves; `Y` is the map the gradient belongs to.
- The table `P` is symmetric and all its entries add up to 1, and so do those of `Q`.
- The gradient points uphill. A film is moved against it.

> **Note:** When P is larger than Q the pair is too far apart on the map and pulls; when Q is larger it pushes.

## Coming Up With The Solution

### Example 1: two equal neighbours and one far away

A film has squared distances 1, 1 and 9. A tiny width gives shares 1/2, 1/2, 0: entropy 1, perplexity 2. A huge width gives 1/3 each: perplexity 3. A wish of 2.5 lies between, and halving finds the width.

**Why this example?** It shows the two ends of the search and why a wish below 2 has no answer here.

### Brute force

Search each film alone in plain loops. With 300 films and 100 rounds that is 9 million exponentials, slow in Python.

### Optimal

Keep arrays of lower and upper ends and bisect all rows at once, after taking the row's smallest distance away. Then put `F = (P - Q) * W`. The sum over j of F times the gap of the places splits into two parts: the row sum of F times the film's own place, minus `F @ Y`.

## Writing The Solution

Read the input, call `pull_and_push`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 * (d + rounds)) and the extra space is O(n^2).

Common mistake: Forgetting the factor w in the gradient. It comes from the slope of 1 / (1 + distance squared) and keeps far films from being thrown away.

**One width for each point makes dense and thin places speak the same language: a number of neighbours.**
