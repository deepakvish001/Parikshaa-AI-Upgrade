## Problem

**Measure how unevenly the router shares out the work, and find how each score should move to make it fairer.**

```text
Input       Output
1           1.231058579
3 2 1       0.250000000 -0.250000000
1 1 0       0.196611933 -0.196611933
0.00 0.00   0.000000000 0.000000000
1.00 0.00
0.00 5.00
```

Both real questions count for tutor 0, so its score gets a positive slope in both rows and tutor 1 the same with a minus.

## Understand The Problem

- Filling rows give no vote, no chance and no gradient, and are not in $N$.
- `real` is a mask of 0 and 1 with one value a row, so it needs the shape (n, 1) next to the chances.
- Each row of the gradient adds up to 0, a good quick test.

> **Note:** With perfectly even chances and shares the penalty equals the weight. It is a push for the router, not a measure of errors.

## Coming Up With The Solution

### Example 1: two questions, two tutors

Weight 1 and the scores (1, 0) and (1, 0). Tutor 0 wins both, so f = (1, 0). Its chance is 0.731059 in both rows, so L = 2 x 0.731059 = 1.462117. The slope of its score is 2 / 2 x 0.731059 x (1 - 0.731059) = 0.196612. Now change the second row to (0, 1): f = (0.5, 0.5), L = 1, and every slope is 0.

**Why this example?** It shows that the push ends when the counts are even, even if single rows are not.

### Brute force

For each score, go through all chances of its row and add up their slopes. That is E steps for each of the n x E scores, all in Python.

### Optimal

Fix a row. The slope of $p_j$ by score $e$ is $p_j(1 - p_j)$ when j is e, and $-p_j p_e$ otherwise. Weighted with f and added up, this is $p_e (f_e - \sum_j f_j p_j)$. The sum is one number a row, `p @ f`. Scale by weight x E / N. For the softmax, take off the row's largest score first.

## Writing The Solution

Read the input, call `fair_work`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n E) and the extra space is O(n E).

Common mistake: Keeping only the term $p_e(1 - p_e) f_e$. A tutor with no questions would then never be pulled up.

**In a softmax every score moves the whole row, so compare each share with the row's average.**
