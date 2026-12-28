## Problem

**Rebuild a ranking after a leak: clean scores with intervals, and a verdict for each lead based on the questions both models saw for the first time.**

```text
Input       Output
1           0 0.555556 0.000000 0.000000 0.489900 -1.165658 -0.167675 0 1 0
2 9         1 0.444444 0.500000 0.215213 0.784787 0.000000 0.000000 0 0 0
333330000
020001111
```

Model 0 reports 5 of 9 but gets 0 of its 4 clean questions right. Model 1 gets all 4 of them right. The interval of the lead goes from -1.165658 to -0.167675, so the first place is reversed.

## Understand The Problem

- A cell belongs to a model and a question, so one question can be clean for one model and leaked for another.
- A lead is judged in the published order, also when it turns out to be negative.
- Questions that both got right or both got wrong change only $k$, not $b$ or $c$.

> **Note:** Comparing only on shared clean questions costs data. If each of two models has half of the questions leaked, about a quarter is left for the pair, so many leads become open. That is the honest answer.

## Coming Up With The Solution

### Example 1: a pair by hand

On 14 shared clean questions, 8 were right only for A and 1 only for B. Then N = 16 and the lead is 7 / 16 = 0.4375. Under the root stands 9 + 1 - 49 / 16 = 6.9375, its root is 2.633913, and 1.96 times that over 16 is 0.322654. The interval goes from 0.114846 to 0.760154, so the lead holds.

**Why this example?** With 5 against 1 on the same 14 questions the interval would go from -0.050 to 0.550, and the lead would be open.

### Brute force

Walk over all questions for each pair. With 200 models and 4,000 questions that is 19,900 pairs and about 80 million slow steps.

### Optimal

Mark the clean cells in a table C and the clean right cells in R. The product of C with its own transpose gives $k$ for all pairs. The product of R with the transpose of C - R gives $b$, and its transpose is $c$. Put the three tables into the formula, sort rows and columns by the reported score, and count above the diagonal.

## Writing The Solution

Read the input, call `recheck_table`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m^2 n) and the extra space is O(m n + m^2).

Common mistake: Comparing two clean scores directly. If the leaked questions of one model were the hard ones, its clean part is easy and its clean score too high.

**Compare two models only where both are honest, and let the interval say when you do not know.**
