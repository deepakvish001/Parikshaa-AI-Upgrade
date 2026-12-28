## Problem

**Fit rents so that each row counts as much as its broker is trusted, then show how far each broker sits from the fit.**

```text
Input      Output
1          16.000000000 2.000000000
4 1 2      -6.000000000 2.000000000
1 3
0 0 10.0
0 2 14.0
1 0 18.0
1 2 22.0
```

The two brokers give parallel lines starting at 10 and 18. Trust 1 against 3 puts the start at 16, so the averages are -6 and 2.

## Understand The Problem

- Trust belongs to a broker, so it is looked up once for every row.
- Rows with trust 0 do not touch the weights but still get a leftover.
- The averages at the end are plain ones, without trust.

> **Note:** Only the ratio of the trusts matters for the weights. Trust 1 and 3 gives the same line as 2 and 6.

## Coming Up With The Solution

### Example 1: one number in place of a line

Two brokers name a rent of 100 and 160 for the same flat, with trust 4 and 1. The best single number is (4 * 100 + 1 * 160) / 5 = 112. Multiplying by the trust itself would weigh them 16 to 1 and give about 103.5.

**Why this example?** It shows in one division why the square root is needed.

### Brute force

Write a row as many times as its trust says and fit as usual. With trust 0.25 this is not possible, and with 20,000 rows and trust 100 it makes 2 million rows.

### Optimal

Look up the trust of each row and take its square root. Multiply the features, the 1 and the rent of the row by it. Solve least squares. Take the leftovers with the original rows, add them up per broker, and divide by the number of rows, guarding against zero rows.

## Writing The Solution

Read the input, call `trusted_fit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * d^2) and the extra space is O(n * d).

Common mistake: Adding the column of ones after the scaling. The starting weight then has another strength in every row, and the line is no longer the asked one.

**The loss squares what you multiply in, so multiply by the root of the weight.**
