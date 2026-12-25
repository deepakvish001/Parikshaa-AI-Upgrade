## Problem

**Pick the island position that makes the total sailing of all people smallest.**

```text
Input      Output
4          8 44
8 1 5 12
2 3 1 5
```

Sorted positions are 1, 5, 8, 12 with 3, 1, 2, 5 people. Half of 11 is passed at position 8, so the pier is there and the distances add up to 44.

## Understand The Problem

- Each island counts as many times as it has people.
- The pier must be on an island.
- On equal totals, the smaller position is printed.

> **Note:** The total can be about 10^15, so use a 64-bit type in C++, Java and C.

## Coming Up With The Solution

### Example 1: a heavy island on one side

Take positions 2, 4, 10 with 1, 1, 5 people. There are 7 people. The count after position 2 is 1, after 4 is 2, after 10 is 7. Half is reached only at 10, so the pier goes there, with total 8 + 6 = 14.

**Why this example?** The middle island by number is at 4, but the heavy island pulls the pier to 10.

### Brute force

Try each island as the pier and add the sailing of all others. That is n times n steps, about 10 billion for the largest input.

### Optimal

Moving the pier right by one unit adds the people left of it and removes the people right of it. So the total falls while fewer than half are behind. Sort by position and stop at the first island where the counted people reach half.

## Writing The Solution

Read the input, call `bestPier`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:one-supply-pier-for-islands-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using the average position. The average makes squared distance small, not the plain distance.

**For plain distances on a line, go to the middle person, not the middle island.**
