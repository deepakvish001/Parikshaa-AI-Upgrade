## Problem

**Measure how well the scores put opened rows above the others, over all rows and then person by person.**

```text
Input                                       Output
1                                           0.437500 0.450000
6
0.9000 0.5000 0.5000 0.2000 0.8000 0.6000
1 0 1 1 0 1
7 7 7 3 3 5
```

Over all rows 3.5 of 8 pairs are won. Persons 7 and 3 give 0.75 and 0, weighted with 3 and 2 rows: 0.45.

## Understand The Problem

- A tie is worth half a pair.
- Only persons with both labels count, above and below the fraction line.
- The weight is the number of rows, not of pairs.

> **Note:** The two answers can be far apart. If one person gets high scores for everything, the total mixes persons, though the app never compares rows of two persons.

## Coming Up With The Solution

### Example 1: five rows

Scores 0.2 (0), 0.4 (1), 0.4 (0), 0.7 (1), 0.9 (0). The places are 1, 2.5, 2.5, 4, 5. The opened rows have 2.5 + 4 = 6.5. Take away 1 + 2 = 3: 3.5 won out of 2 times 3 = 6 pairs, so 0.583333.

**Why this example?** It has a tie across the two labels, the case where simple ranks fail.

### Brute force

Compare each opened row with each other row. For 50,000 rows that can be 600 million pairs.

### Optimal

The place of an opened row counts the rows below it, itself, and half of its ties. Summed over the opened rows this is the won pairs plus the pairs inside the opened rows, which are always P(P+1)/2. So one sort is enough. For persons, sort by person and then score, start places and ties again at each person, and add up per person by weighted counting. All rows together are the same thing with one person.

## Writing The Solution

Read the input, call `order_quality`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Letting ties run across persons, or keeping the rows of a one-label person in the lower sum.

**A sum of ranks knows the result of every pair.**
