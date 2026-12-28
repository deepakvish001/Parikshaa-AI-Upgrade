## Problem

**How well can each column alone tell the late homes, and which columns do it too well to be honest?**

```text
Input       Output
1           0.600000
5 2 50      0.600000 1.000000
30 50       1
10 0
20 50
40 0
20 10
1 0 1 0 0
```

Column 1 is high exactly for the two late homes, so one cut gets all 5 right, while the base makes 2 mistakes.

## Understand The Problem

- Both directions count: a small value may be the sign of a late home.
- The score is never below the base, because a cut outside all values says the same for everybody.
- Doubt is measured against the base's mistakes, not against all homes.

> **Note:** A suspicious column is not always wrong. It is a reason to ask when the number was written.

## Coming Up With The Solution

### Example 1: the days since the last payment

Values 2, 5, 5, 9 with answers 1, 1, 0, 0. After 2: 1 late home on the left and 2 others on the right, so the opposite rule has 1 + 2 = 3 right. After the second 5: 2 late homes on the left, 1 other on the right, again 3 right. The score is 0.75.

**Why this example?** The two equal values have different answers, so no cut can be perfect.

### Brute force

Count again for each cut. With 50,000 homes that is 2.5 billion steps for a single column.

### Optimal

Sort every column and carry the answers along. Running sums tell how many late homes lie to the left of each place; the others on the left and the late ones on the right are right. The opposite rule gets `n` minus that. Keep only places where the next value differs, take the best, and use whole numbers for the last comparison.

## Writing The Solution

Read the input, call `column_scores`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(d · n log n) and the extra space is O(n · d).

Common mistake: Reading a place between equal values. It invents a cut that does not exist and makes noise look clever.

**Before you praise a feature, ask how it could know so much.**
