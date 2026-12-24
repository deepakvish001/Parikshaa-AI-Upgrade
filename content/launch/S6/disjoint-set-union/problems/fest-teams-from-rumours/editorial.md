## Problem

**Accept rumours that fit, reject the rest, answer questions, and count the possible team lists.**

```text
Input   Output
4 5     same
2 1 2   unknown
2 2 3   1 4
2 1 3
3 1 3
3 1 4
```

Students 1 and 3 are both different from 2, so they are the same. The rumour that they differ is rejected. Student 4 has no rumour, so 1 and 4 are unknown. Two free groups give 4 ways.

## Understand The Problem

- A false rumour is thrown away completely.
- Only students linked by accepted rumours can be compared.
- Each group can be painted in exactly two ways.

> **Note:** With no modulo the number of ways would have thousands of digits.

## Coming Up With The Solution

### Example 1: matching through two differences

Say 5 differs from 6, and 7 differs from 8. A rumour says 6 and 8 are the same. Then 5 differs from 6, which matches 8, which differs from 7, so 5 and 7 are the same.

**Why this example?** The new link joins two leaders, but the bit on it must account for the bits below them.

### Brute force

For every line, search the accepted rumours from a, flipping the team on each difference, to see whether b is reached and in which team. This repeats the whole search every time.

### Optimal

Keep a union-find where each node stores its parent and a bit: different from the parent or not. Finding the leader adds the bits along the way with xor and compresses the path. For a and b with one leader, their relation is the xor of the two bits. With two leaders, attach one with bit pa xor pb xor the wanted relation. Count groups, and print 2 to that power.

## Writing The Solution

Read the input, call `teamRumours`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-teams-from-rumours-run]]

The time complexity is O(n + q · α(n)) and the extra space is O(n).

Common mistake: forgetting to update the bits while compressing the path.

**Store relation to the parent, and combine relations with xor.**
