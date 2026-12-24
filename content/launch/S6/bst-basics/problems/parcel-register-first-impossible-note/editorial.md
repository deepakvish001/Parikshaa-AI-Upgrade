## Problem

**Find the first number on the note that cannot belong to a search for t.**

```text
Input               Output
6 45                5
80 20 60 30 70 45
```

The limits become below 80, above 20, below 60, above 30. Then 70 is outside 30 to 60, at position 5.

## Understand The Problem

- The tree is unknown; only the order of reads matters.
- Every read leaves a range for all later ones.
- Nothing can be read after `t`.

> **Note:** A number can agree with the one just before it and still break a much older limit.

## Coming Up With The Solution

### Example 1: an old limit broken

t = 50 and the note 90 10 95. After 90, everything must be below 90. After 10, above 10. 95 is above 10 but not below 90, so the answer is 3.

**Why this example?** Checking only neighbours would accept it.

### Brute force

Compare each number with every earlier one. A note of 100000 numbers costs about 5 billion checks.

### Optimal

Start with low = 0 and high = 1000001. For each number, reject it if t was already read or it is not strictly inside. If it is below t it becomes the new low, if above the new high.

## Writing The Solution

Read the input, call `firstBad`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parcel-register-first-impossib-run]]

The time complexity is O(m) and the extra space is O(1).

Common mistake: keeping only the previous number instead of both limits.

**A search path is a range that only shrinks.**
