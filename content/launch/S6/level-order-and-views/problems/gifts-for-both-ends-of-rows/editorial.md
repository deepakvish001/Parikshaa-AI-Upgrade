## Problem

**Count the people at the ends of the rows and add their lucky numbers.**

```text
Input              Output
8                  6 23
1 2 3 4 5 -1 6 7
```

Each row gives its two ends. The row 4 5 6 gives 4 and 6. The rows with one person give one each.

## Understand The Problem

- `-1` means there is no child on that side.
- A row is one generation.
- The output is a count and then a sum.

> **Note:** Two different people can have the same lucky number, so decide "same person" by position and not by value.

## Coming Up With The Solution

### Example 1: rows of size one and two

Take `5 1 2 9`. Row 0 is 5: one gift. Row 1 is 1 2: both ends, two gifts. Row 2 is 9: one gift. That is 4 people with sum 17.

**Why this example?** It has lonely rows at the top and at the bottom, where the double gift mistake shows.

### Brute force

Sort each row and put the first and last position in a set, so a lone person enters once. It works but sorting is not needed.

### Optimal

Walk the tree row by row with a list for the current row. The first item is the left end. If the row has at least two items, the last item is a second person. Add them to the count and the sum, then build the next row. Every node is handled once.

## Writing The Solution

Read the input, call `endGifts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gifts-for-both-ends-of-rows-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: adding first and last of every row without checking the size. A lonely person is then counted twice.

**A view from each side can meet at one person, so check the row size.**
