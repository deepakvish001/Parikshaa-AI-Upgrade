## Problem

**Find the island that two friends can both reach with the smallest larger number of rides.**

```text
Input     Output
4 3 1 4   1 2
1 2
1
2 3
1 1
4
2
1 1
2
3
```

Company 1 takes Asha from island 1 to 2 or 3. Bela goes from 4 to 2 by company 2, and from 2 to 3 by company 3. Island 2 costs 1 ride each, which beats island 3.

## Understand The Problem

- Rides go only from pick-up islands to drop islands.
- The score of an island is the larger of the two counts.
- Ties go to the smaller island.

> **Note:** One company can join tens of thousands of islands in pairs.

## Coming Up With The Solution

### Example 1: a chain of two companies

Company A takes island 1 to islands 2 and 3, and company B takes island 4 to island 3. Asha on 1 and Bela on 4 can both reach island 3 in 1 ride, so the answer is 1 ride on island 3.

**Why this example?** Both friends need different companies, and neither can go to the other.

### Brute force

Grow each friend's set one ride at a time and look through all companies each round. A long chain makes this very slow.

### Optimal

Add one node per company. Pick-up islands point to it and it points to the drop islands. The graph then has only as many edges as the lists are long. Breadth-first search from `s` and from `t`; a ride is two edges, so halve the distance. Scan islands in order and keep the first with the smallest larger value.

## Writing The Solution

Read the input, call `meetPoint`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ferry-companies-two-friends-me-run]]

The time complexity is O(n + S) and the extra space is O(n + S).

Common mistake: making a link for every pair of pick-up and drop island. Memory and time run out.

**A group that joins everyone to everyone becomes one extra node.**
