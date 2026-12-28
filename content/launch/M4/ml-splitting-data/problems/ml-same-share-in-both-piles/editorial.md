## Problem

**Fill the test pile so that each class keeps its share of the full list, and pick inside a class by the smallest keys.**

```text
Input           Output
1               2 1 0
7 3             1 5 6
0 0 1 0 2 0 1
5 1 8 9 0 2 3
```

The counts become 2, 1 and 0. Row 4 has the smallest key of all, but its class got no place, so it stays out.

## Understand The Problem

- The counts must add up to `take`, so rounding each class alone is not enough.
- A class can get 0 places when it is very small.
- Equal fraction parts go to the smaller class number, equal keys to the smaller row.

> **Note:** With few test records, a plain draw can miss the rare class. Then the score says nothing about it.

## Coming Up With The Solution

### Example 1: ten records, two classes

Class 1 has 7 records, class 2 has 3, and `take` is 3. The shares are 2.1 and 0.9. The whole parts are 2 and 0, and one place is free. Its fraction part 0.9 beats 0.1, so class 2 gets it. The counts are 2 and 1.

**Why this example?** The free place goes to the smaller class here, so giving it to the biggest class would be wrong.

### Brute force

For each class walk over the whole list again. With 50,000 records that are all their own class this is 2.5 billion steps.

### Optimal

Work with whole numbers: quotient and remainder of `take * n_c` by `n` give the whole part and the order of the fraction parts, so a tie is a true tie. A stable sort by falling remainder keeps the smaller class first. Then sort all rows by class and key together. Each class is one block, and a row is chosen when its place in the block is below the count of its class.

## Writing The Solution

Read the input, call `fair_test_rows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Comparing the fraction parts as floats. Two equal parts can differ in the last digit, and the wrong class wins.

**Share the places first, with exact remainders, and only then pick the rows.**
