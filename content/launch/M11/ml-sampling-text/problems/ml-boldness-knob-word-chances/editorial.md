## Problem

**Turn one list of scores into chances for several temperatures, also for temperature 0 and for huge scores.**

```text
Input            Output
1                0.665241 0.244728 0.090031
3 3              0.506480 0.307196 0.186324
2.00 1.00 0.00   1.000000 0.000000 0.000000
1.00 2.00 0.00
```

The gaps to the best score are 0, 1 and 2. At temperature 1 the powers are 1, 0.3679 and 0.1353, and dividing by their sum gives the first row.

## Understand The Problem

- Only the gaps between scores matter, not the scores themselves.
- Each row of the answer adds up to 1.
- Temperature 0 cannot be put into the formula; it has its own rule.

> **Note:** As the temperature falls, the formula itself moves towards the rule for 0: tied words keep equal chances and all others go to 0.

## Coming Up With The Solution

### Example 1: two huge scores

Scores 1002 and 1000, temperature 2. The gaps are 0 and -2, divided by 2 they are 0 and -1. The powers are 1 and 0.367879, their sum is 1.367879, and the chances are 0.731059 and 0.268941.

**Why this example?** The power of 501 is still a number, but the power of 1002 at temperature 1 is not.

### Brute force

Work out the whole sum again for each word. With 5,000 words that is 25 million powers for one temperature.

### Optimal

Subtract the highest score from all scores. The chances stay the same, because top and bottom of the fraction are divided by the same number. Now the largest power is 1 and the sum is at least 1, so neither overflow nor division by 0 can happen. Give the temperatures a second axis and one division makes the whole table. Rows with temperature 0 get the marks of the highest words divided by their count.

## Writing The Solution

Read the input, call `word_chances`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k n) and the extra space is O(k n).

Common mistake: Cutting large scores to a fixed limit. It stops the overflow, but two different large scores become equal and get equal chances.

**Subtract the maximum first, then let the temperature stretch or shrink the gaps.**
