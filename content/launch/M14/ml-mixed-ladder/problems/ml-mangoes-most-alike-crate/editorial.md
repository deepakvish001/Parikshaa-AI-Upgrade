## Problem

**Make the columns fair with the known mangoes and give each new mango to the crate with the nearest centre.**

```text
Input                 Output
1                     1 2.061553
4 2 3 2               0 1.000000
200.00 10.00 1.00 0
300.00 10.00 1.00 0
200.00 14.00 1.00 1
300.00 14.00 1.00 1
350.00 13.00 7.00
250.00 12.00 1.00
```

In fair units the first new mango is 2.061553 from crate 1 and 2.5 from crate 0; the second is 1 from both and goes to crate 0.

## Understand The Problem

- Mean and spread come from `known` alone, and `new` is only measured with them.
- A column that never changes among the known mangoes is left out, even if a new mango differs there.
- Equal distances go to the smallest crate number.

> **Note:** In fair units a step of 1 means one usual difference of that column, so grams, kilograms and centimetres all speak the same language.

## Coming Up With The Solution

### Example 1: two mangoes, two columns

Known are (100, 5) in crate 0 and (300, 7) in crate 1. The means are 200 and 6, the spreads 100 and 1, so the centres are (-1, -1) and (1, 1). A new mango (180, 7) becomes (-0.2, 1). It is 2.154 from crate 0 and 1.2 from crate 1.

**Why this example?** In plain numbers the 80 grams to crate 0 beat the 120 grams to crate 1, and the length was not heard at all.

### Brute force

Loop over new mangoes, crates and columns. For 5,000 mangoes, 10 crates and 8 columns this is 400,000 small steps, slow in plain Python but correct.

### Optimal

Find the columns where the largest known value is above the smallest. Change both tables with the known mean and spread, average the rows of each crate, and let NumPy subtract every centre from every new row at once.

## Writing The Solution

Read the input, call `pick_crates`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((n + m k) d) and the extra space is O((n + m k) d).

Common mistake: Working out mean and spread over all rows together. Then one odd mango in today's delivery changes the crate of the others.

**Learn the ruler from the known rows, then only measure with it.**
