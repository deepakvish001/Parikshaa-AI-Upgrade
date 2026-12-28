## Problem

**Decide whether the daily numbers have one level or two, and on which day the second begins.**

```text
Input         Output
2             4 2.000000 8.000000
6 2 5         0 1.500000 1.500000
2 1 3 8 9 7
4 1 3
1 2 1 2
```

Splitting into 2, 1, 3 and 8, 9, 7 leaves squared gaps of 2 on each side; with the price of 5 that is far below 58.

## Understand The Problem

- The answer is the first day of the new setting, not the last of the old.
- Each part adds up its gaps, so a long part weighs more than a short one.
- Equal cost means that nothing changed.

> **Note:** Without a price the best cut never loses to one mean. The price is what separates a real slip from luck.

## Coming Up With The Solution

### Example 1: five calm days

Numbers 1, 1, 4, 5, 4 with price 3 and least 2. One mean is 3 and costs 4 + 4 + 1 + 4 + 1 = 14. A change on day 3 has means 1 and 4.333 and costs 0 + 0.667 + 3 = 3.667. A change on day 4 costs 6 + 0.5 + 3 = 9.5. Day 3 wins.

**Why this example?** Both cuts beat one mean, so you see that the cheapest one has to be taken.

### Brute force

Cut at each day and add all gaps again. With 50,000 days that is 2.5 billion steps.

### Optimal

The squared gaps of a part are its sum of squares minus its sum squared over its count. Two running sums give this for every front part, and the whole minus the front gives the back. All costs come out of one array expression; then the allowed days, the price and the ties are applied.

## Writing The Solution

Read the input, call `roller_change`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Taking the largest step between two days. One noisy pair says little; the level over many days says a lot.

**Let every extra number in a model pay for itself.**
