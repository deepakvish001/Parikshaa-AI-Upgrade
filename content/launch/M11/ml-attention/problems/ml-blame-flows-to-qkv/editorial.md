## Problem

**From the gradient at the notes, find the gradients at the queries, the keys and the values.**

```text
Input     Output
1         2.000000
2 2 1 1   0.000000
0         0.000000
1         0.000000
1         2.500000
3         0.500000
2
6
11
10
1
2
```

Equal weights 0.5 have blames 2 and 6, so the scores get -1 and 1, and the query gets -1 plus 3, which is 2.

## Understand The Problem

- Blocked places have weight 0, so no blame passes through them.
- A listener with one allowed speaker always gives him weight 1: only the value gets blame.
- The three results have the shapes of `Q`, `K` and `V`.

> **Note:** To test such code, nudge one number up and down by 0.00001, take the difference of the losses and divide by 0.00002. It must be close to the gradient.

## Coming Up With The Solution

### Example 1: weights 0.25 and 0.75

Take `d = 1`, keys 1 and 5, and blames 8 and 4 for the two weights. The weighted mean is 0.25 · 8 + 0.75 · 4 = 5. The scores get 0.25 · 3 = 0.75 and 0.75 · (-1) = -0.75. The query gets 0.75 · 1 - 0.75 · 5 = -3.

**Why this example?** It shows that the blames of a row of scores add up to 0. So with equal keys the query would get nothing.

### Brute force

The table of how each weight reacts to each score has `m` times `m` entries for every listener: 343 million for 700 by 700.

### Optimal

Work backward. `V` gets $A^\top G$, and the weights get $G V^\top$. For softmax, subtract from each row its weighted mean and multiply by the weights; this uses the special form of the big table without building it. Then the scores hand their blame to `Q` with `K`, and to `K` with `Q`, both divided by the root of `d`. For the weights themselves, subtract the largest allowed score before `exp` and give silent rows the total 1.

## Writing The Solution

Read the input, call `share_blame`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n m (d + p)) and the extra space is O(n m).

Common mistake: Using weight times (1 minus weight) alone. A score that rises also pushes the other weights of its row down.

**Each step back is a matrix product, and softmax only adds "minus the row's weighted mean".**
