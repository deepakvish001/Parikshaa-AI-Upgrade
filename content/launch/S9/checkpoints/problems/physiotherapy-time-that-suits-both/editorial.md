## Problem

**Count the common free blocks of at least k minutes and find the first one.**

```text
Input    Output
2 3 10   3 5
50 90
0 30
5 18
20 65
70 75
```

Sorted, the lists are 0 to 30 and 50 to 90 against 5 to 18, 20 to 65 and 70 to 75. The common parts of 13, 10 and 15 minutes reach the limit of 10, and the 5 minute part does not. The printed pair is the count and the first start.

## Understand The Problem

- A period is from `l` to `r`, and its length is `r - l`.
- One person's periods are apart, so two common parts never join into one.
- The input order says nothing about time.

> **Note:** Because each person's periods do not touch, every overlap of one pair is a whole shared block.

## Coming Up With The Solution

### Example 1: one long period against short ones

Let the patient be free from 0 to 100, and the other from 40 to 45, 1 to 4 and 90 to 91, with k = 2. Sorted: 1 to 4, 40 to 45, 90 to 91. The overlaps last 3, 5 and 1 minutes, so two are useful and the first starts at 1.

**Why this example?** The long period starts first but must stay, which breaks the rule of dropping the earlier start.

### Brute force

Comparing every pair is right, but with 20000 periods each that is 400 million pairs.

### Optimal

Sort both lists. Look at the first unused period of each. Their common part runs from the larger start to the smaller end; count it if it is at least `k` long. The period with the smaller end can meet nothing later in the other list, so move past it. Each step removes one period.

## Writing The Solution

Read the input, call `sharedSlots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:physiotherapy-time-that-suits-run]]

The time complexity is O(n log n + m log m) and the extra space is O(n + m).

Common mistake: moving the pointer of the period that starts earlier. It may still be running when the next periods of the other person begin.

**With two sorted interval lists, the one that ends first is the one you are finished with.**
