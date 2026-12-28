## Problem

**Repair a masked softmax so that very large scores, rubbish in hidden places and empty rows all give the right weights and the right log of the sum.**

```text
Input                  Output
1                      0.500000 0.500000 0.000000 0.693147181
3 3                    0.500000 0.000000 0.500000 1.69314718
0.0000 0.0000 5.0000   0.000000 0.000000 0.000000 silent
1.0000 nan 1.0000
2.0000 3.0000 4.0000
1 1 0
1 0 1
0 0 0
```

Row 1 hides the loud 5, so the two zeros share the weight and the sum of their exponentials is 2. Row 3 has nobody to hear, so its weights are 0 and the log of its empty sum is shown as silent.

## Understand The Problem

- Only differences between kept scores matter for the weights.
- A hidden `nan` cannot be removed by multiplying with 0, because `nan` times 0 is `nan`.
- `L` moves with the scores: 10 more on every score is 10 more on `L`.

> **Note:** The same log of a sum turns scores into a loss in a language model, so it must be safe too.

## Coming Up With The Solution

### Example 1: a row with the scores 1002 and 1000

The largest score is 1002. The differences are 0 and -2, the exponentials 1 and 0.1353, their sum 1.1353. The weights are 0.8808 and 0.1192. L = 1002 + log 1.1353 = 1002.1269.

**Why this example?** Neither exponential of the original scores fits in a float, yet every number in the walk is small.

### Brute force

Collect the kept scores of each row in a list, take their largest value away and add up. It is right, and slow only because Python walks through every place.

### Optimal

Replace hidden places by minus infinity with a choice, not with a product. Take the largest value of each row; it is minus infinity exactly for silent rows, so put 0 there instead. Subtract, take exp and sum. Use 1 as the divisor of silent rows. L is the largest score plus the log of the sum, and minus infinity for silent rows.

## Writing The Solution

Read the input, call `safe_weights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n m) and the extra space is O(n m).

Common mistake: Writing -1e9 for hidden places. It works for years and then a kept score lies below it.

**Subtract the largest kept score first, and nothing in the row can overflow.**
