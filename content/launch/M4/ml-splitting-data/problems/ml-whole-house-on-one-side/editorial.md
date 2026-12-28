## Problem

**Repair the split so that all rows of a house land in the same pile.**

```text
Input                   Output
1                       3 5
8 3 40                  0 1 5
12 12 5 30 5 12 30 30   2 3 4 6 7
5 30 12
```

The given program takes exactly 4 rows: both rows of house 5 and two of house 30. The third row of house 30 stays in train, so that house is on both sides.

## Understand The Problem

- The share is a lower limit, not an exact size: the last house taken may pass it.
- A share reached exactly is enough.
- The last house of `order` stays in train in every case.

> **Note:** The model remembers the usual use of a house from its other rows. The test then asks about houses it knows, and the small miss of 4 units says nothing about new ones.

## Coming Up With The Solution

### Example 1: three houses

Houses A, B, C have 3, 2 and 5 rows, in this order, and the share is 40 percent of 10, so 4 rows. A gives 3, which is under 4. B brings it to 5, and we stop. The torn version would take 4 rows: 3 of A and 1 of B.

**Why this example?** The share falls inside house B, which is just where a cut by rows tears a house.

### Brute force

For each house walk over all rows again to collect its own. With 50,000 rows and 25,000 houses that is over a billion steps.

### Optimal

Give each row the place of its house in `order`. Count the rows per place and add the counts up. The first sum that reaches the share tells how many houses to take, at most all but one. A row is in the test pile when its place is below that number.

## Writing The Solution

Read the input, call `split_houses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Repairing only the rounding of the number of rows. Any cut that counts rows can fall inside a house.

**What belongs together moves together, and the size of the pile has to give way.**
