## Problem

**Give each fresh lot its chance of spoiling, so well that the mean log loss is at most 0.38, although much of the sheet is missing.**

```text
Input                      Output
1                          0.100333 0.133046 0.220468 0.172513 0.006377 0.954270 0.352441 0.883946
1 1 20 3 8
? 870.950 162.529 0
0.019 ? ? 1
? ? ? 0
0.053 ? ? 1
-0.004 224.578 277.490 1
? 593.573 196.837 0
0.261 -145.177 485.547 1
? 808.324 ? 0
? 436.670 -157.549 0
-0.018 246.927 329.344 1
? 881.265 57.456 0
-0.412 482.930 ? 1
? 781.347 180.059 0
? 713.785 56.554 0
-0.383 ? 169.026 1
? 194.613 393.415 1
? 356.258 ? 0
-0.113 175.359 ? 1
0.241 ? ? 1
? ? ? 1
? 777.662 ?
? 684.394 ?
? 505.787 ?
? 594.887 ?
? 1327.770 39.053
0.059 ? 288.375
? ? 85.922
0.510 71.456 ?
```

The gaps and the values together point clearly to the right label for these eight lots.

## Understand The Problem

- A question mark is not a value, but it is a fact about the lot.
- Some columns are blank by chance, some because of what the clerk saw.
- The loss punishes a sure wrong answer far more than a careful one.

> **Note:** Dropping rows with a question mark leaves almost nothing: with 8 columns hardly 5 rows in 100 are complete.

## Coming Up With The Solution

### Example 1: one column, ten lots

Five lots spoiled and four of them have a question mark. Five stayed fine and one has it. Seeing a question mark, the chance of spoiling is 4 / (4 + 1) = 0.8. After filling with the mean, all these lots show one middling number and this 0.8 is gone.

**Why this example?** The column can be worthless as a number and still be the best clue on the sheet.

### Brute force

Handle each column alone: how often is it missing for each label, and where do its values lie for each label? Multiply the evidence. It works well here because the columns act nearly on their own.

### Optimal

Keep both kinds of evidence. Fill each gap with the column mean, so the value column stays neutral there, and add a 0/1 column for the gap. Scale all columns, and train a logistic regression with a small penalty, so a column that is always missing or a weight that wants to run away does no harm. Its output is a chance, as the loss needs.

## Writing The Solution

Read the input, call `spoil_chance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d^2) and the extra space is O(n · d).

Common mistake: Trying smarter and smarter filling. Every filling hides which cells were empty, and that is where much of the answer sits.

**Ask why a value is missing before you decide what to put there.**
