## Problem

**Repair a lunch plan in which every day gets the same children.**

```text
Input     Output
1         5
1 3 5 2   1 2
          0 3
          4 3
```

Day 0 gets 1 2. The same generator goes on with 0 3 for day 1 and 4 3 for day 2. The numbers 0 to 4 all appear, so `seen` is 5.

## Understand The Problem

- The picks of one day are different children, because of `replace=False`. Across days a child may come again.
- `seen` counts a child once, however often the child helps.
- In sample 2 two days are equal by luck, so equal days alone do not prove a bug. All days equal, in every plan, does.

> **Note:** This bug is common in training programs. The rows are shuffled again in every round, but with a fresh generator each time, so the order never really changes.

## Coming Up With The Solution

### Example 1: opening a book

Say the stream of a seed gives 3, 0, 2 for three days with one helper. The broken program opens the book at page 1 every day and reads 3, 3, 3. The right one keeps the book open and reads 3, then 0, then 2, so `seen` is 3 and not 1.

**Why this example?** Day 0 is right in both ways. That is why a test with one day never finds this bug.

### Brute force

For day 5, start the stream again, throw away the picks of days 0 to 4, and keep the next ones. This is right, but for 2,000 days it makes about 2 million calls.

### Optimal

The line that makes the generator stands inside the loop, so it runs every day and forgets all days before. Move it above the loop. Now there is one generator, and it remembers its place from day to day. Nothing else has to change.

## Writing The Solution

Read the input, call `lunch_helpers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(days * n) and the extra space is O(days * k).

Common mistake: Using `seed + day` for each day. The days look different, but it is not the agreed stream, and the plan of seed 5 for day 1 is then the plan of seed 6 for day 0.

**Make the generator once, then let it run through all the days.**
