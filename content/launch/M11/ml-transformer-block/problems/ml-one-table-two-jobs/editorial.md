## Problem

**Find the loss and the gradient of a word table that is used both to look words up and to score them.**

```text
Input   Output
1       0.861995
3 2 1   0.266956 -0.422319
1 0     0.155362 0.000000
0 1     -0.577681 0.000000
1 1
1 0
0 1
0
2
```

Row 0 is 0.422319 from the end job and (-0.155362, -0.422319) from the start job, together (0.266956, -0.422319).

## Understand The Problem

- `ids` says which rows the start job uses; the end job uses every row.
- A word that is never read still gets a gradient.
- `n` divides the whole loss, so it divides both parts.

> **Note:** Sharing the table saves V times d parameters, often a large part of a small model. It also lets rare words learn at every place, through the end job.

## Coming Up With The Solution

### Example 1: a word read twice

Say places 0 and 2 both read word 7, and the start job sends them (0.1, 0) and (0.3, -0.2). Row 7 must gain (0.4, -0.2). Then the end job adds its own row on top.

**Why this example?** It shows both sums: over the places of one word, and over the two jobs.

### Brute force

Change one number of the table and compute the whole loss again. With 30,000 numbers and 2,000 places that is far too slow, but it is a perfect check.

### Optimal

Compute h, the scores and the chances, with the largest score taken off first. The error of the scores is G = (p - one-hot) / n. The scores are h times E transposed, so the end job gets G transposed times h. The error of h is G E, and before A it is G E times A transposed; each of its rows is added to the row of its word with an add that respects repeats.

## Writing The Solution

Read the input, call `table_gradient`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n V d + n d^2) and the extra space is O(n V + V d).

Common mistake: Writing `grad[ids] += part`. NumPy reads the rows once, adds and writes back, so a repeated word keeps only its last part.

**When one number is used in two places, its gradients add up.**
