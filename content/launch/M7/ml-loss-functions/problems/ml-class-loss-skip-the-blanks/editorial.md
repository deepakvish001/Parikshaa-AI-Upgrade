## Problem

**Find the mean class loss over the rows that have a label, and its slope for every logit, with zeros for the blank rows.**

```text
Input    Output
1        500.34657359
3 2 -1   -0.25000000 0.25000000
0 0      0.00000000 0.00000000
5 1      0.50000000 -0.50000000
1000 0
0 -1 1
```

Entry 1 costs 0.69314718 and entry 3 costs 1000. Entry 2 is blank, so the mean divides by 2 and gives 500.34657359.

## Understand The Problem

- `blank` is a number given with each case; compare with it, do not guess it.
- The slopes of one filled row add up to 0: what the right category gains, the others lose.
- With no filled row there is nothing to divide by, so the answer is 0 by rule.

> **Note:** Sentences of unequal length are filled up with blanks to make one table. If those blanks counted, a batch of short sentences would look better than it is.

## Coming Up With The Solution

### Example 1: two filled rows and two blank ones

Four rows, two of them blank. The filled ones give their right category the chances 0.5 and 0.8. They cost 0.693147 and 0.223144, together 0.916291. Divided by 2 the loss is 0.458145. Divided by 4 it would be 0.229073.

**Why this example?** The wrong divisor makes the loss smaller the more blanks there are, though the model is the same.

### Brute force

Use decimals with 60 digits, cell by cell. They hold $\exp(1000)$, but 60,000 cells take far too long.

### Optimal

Pick the filled rows with a mask. Subtract each row's largest logit: the chances stay the same and no power overflows. The log of a chance is the moved logit minus the log of the row's sum. The loss is minus the mean of the logs at the right categories. The slopes are the chances with 1 taken off at the right category, divided by the number of filled rows, and written into a table of zeros.

## Writing The Solution

Read the input, call `filled_rows_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · k) and the extra space is O(n · k).

Common mistake: Indexing with the blank label before the mask. A label of -1 raises no error; it silently reads the last category.

**Mask first, then log chances, then divide by what is left.**
