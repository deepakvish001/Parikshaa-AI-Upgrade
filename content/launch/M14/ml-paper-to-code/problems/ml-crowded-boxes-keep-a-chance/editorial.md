## Problem

**Lower the scores of overlapping masks once, all together, and report the best ones.**

```text
Input                   Output
1                       4 3.00000000 0.56666667 3.60000000
4 8 5 linear 1 0.2 10   4
0 0.9 99990000          0 0.90000000
0 0.8 04999000          2 0.70000000
0 0.7 00019999          3 0.60000000
1 0.6 99900000          1 0.48000000
```

Candidate 1 repeats part of candidate 0 and falls to 0.48. Candidate 2 touches only candidate 1, which is doubtful itself, so its score stays 0.7.

## Understand The Problem

- The digits count twice: against `cut` they make the mask, and on the mask they make the score.
- The largest overlap $c$ looks only at earlier masks of the same class.
- The divisor uses the $c$ of the mask that votes, not of the mask that is judged.

> **Note:** Leaving copies out loses nothing. The first of the equal masks has the same overlap with $j$, and its smaller $c$ makes its vote at least as strong.

## Coming Up With The Solution

### Example 1: a chain of three

Three masks of one class have $o_{01} = 0.5$, $o_{12} = 0.5$ and $o_{02} = 0$, with the linear kernel. Then $c$ is 0, 0.5, 0.5. Mask 1 gets 0.5. Mask 2 hears 1 from mask 0 and 0.5 / 0.5 = 1 from mask 1, so it keeps its whole score.

**Why this example?** It shows what the divisor does: mask 1 is probably a repeat of mask 0, so it may not push mask 2 down.

### Brute force

Compare every pair of masks pixel by pixel. With 1500 masks of 580 pixels that is more than 600 million steps.

### Optimal

With masks as rows of zeros and ones, M times its transpose counts the shared pixels of all pairs, and its diagonal holds the sizes. Keep the pairs above the diagonal with equal classes. The column maximum is $c$. Divide each row by $f(c)$ of that row, write infinity where nobody votes, and take the column minimum, at most 1.

## Writing The Solution

Read the input, call `decay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2 · P), inside one matrix product and the extra space is O(n^2 + n · P).

Common mistake: Dividing along the wrong axis. The table is square, so nothing crashes; only a chain of masks shows the wrong numbers.

**When every step reads only the old overlaps, the whole loop over picks becomes one maximum and one minimum.**
