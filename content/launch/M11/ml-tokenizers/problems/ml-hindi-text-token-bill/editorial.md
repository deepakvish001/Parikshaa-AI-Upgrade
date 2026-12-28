## Problem

**From letter and token counts per script, find tokens per letter, the bill in rupees and how many times the first script's bill it is.**

```text
Input                  Output
1                      0.250000 500.000000 1.000000
3 1 10 100000 250.00   0.500000 800.000000 1.600000
40                     1.842105 2000.000000 4.000000
44
38
10
22
70
```

The first script pays for 20 tokens a send and the third for 80, so the bills are 500 and 2000 rupees and the third number is 4.

## Understand The Problem

- A row is a script and a column is a notice.
- The wrapper is paid on every notice, even an empty one, but it is not part of tokens per letter.
- The third number compares bills, so the wrapper is inside it.

> **Note:** A wrapper hides part of the difference. In sample 1 the third script has 7 times the tokens of the first but only 4 times the bill.

## Coming Up With The Solution

### Example 1: two notices, wrapper 5

Letters 10 and 30, tokens 20 and 30. Tokens per letter is 50 / 40 = 1.25. Paid tokens are 50 + 2 · 5 = 60. With 1000 sends that is 60000 tokens, and at 100 rupees a million the bill is 6 rupees.

**Why this example?** The two notices have ratios 2 and 1. Their average is 1.5, not 1.25, so the wrong way shows.

### Brute force

Visit every notice of every script and keep three running sums. It is right and just as many steps, only in slow Python loops.

### Optimal

Sum both tables along axis 1, which leaves one number per script. Divide the sums for the first column. Add `m` times `extra` to the token sum, multiply by sends and price and divide by one million. Divide the bills by the first bill, and stack the three columns.

## Writing The Solution

Read the input, call `script_bill`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k·m) and the extra space is O(k).

Common mistake: Adding the wrapper once for the whole set. It travels with every notice.

**Add first and divide last, and pay for everything that is sent.**
