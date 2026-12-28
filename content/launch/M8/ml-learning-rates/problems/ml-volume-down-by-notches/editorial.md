## Problem

**Give the learning rate at asked steps when it falls in notches, and when it falls smoothly.**

```text
Input                         Output
1                             0.800000000000 0.400000000000 0.200000000000
2 3 0.8000 0.5000 0.2500 20   0.800000000000 0.565685424949 0.200000000000
4 12
0 5 20
```

Step 5 lies after the mark 4 and before 12, so one notch is passed and the rate is 0.4. Step 20 lies after both: 0.2.

## Understand The Problem

- The mark's own step already has the lower rate.
- Marks may come in any order, and a repeated mark counts each time.
- The power of the smooth rate is a fraction, not a whole number.

> **Note:** The two are cousins. With a mark at every multiple of `span` and the same factor, the staircase touches the smooth curve at each mark.

## Coming Up With The Solution

### Example 1: an evening of music

Base 1, factor 0.5, marks 9, 3, 3. Sorted they are 3, 3, 9. Step 2 has passed 0 marks: 1. Step 3 has passed 2: 0.25. Step 10 has passed 3: 0.125.

**Why this example?** The repeated mark shows why marks are counted and not only looked up in a set.

### Brute force

Compare every asked step with every mark. With 20,000 of each that is 400 million comparisons.

### Optimal

Sort a copy of the marks. The number of marks at or before a step is the place where the step would go in, after its equals. A binary search finds it, for all asked steps in one call. Then raise `factor` to the array of counts and `keep` to the array of fractions.

## Writing The Solution

Read the input, call `turned_down`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((m + q) log m) and the extra space is O(m + q).

Common mistake: Taking the place before the equals. Then the rate falls one step too late, which is easy to miss in a plot.

**A staircase is a count, and a count in a sorted list is a position.**
