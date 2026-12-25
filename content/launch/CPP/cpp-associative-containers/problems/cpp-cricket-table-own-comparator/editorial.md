## Problem

**How do you keep a league table ordered by your own rule while results keep changing it?**

```text
Input           Output
2 6             hawks lions
lions 4 10      kites
hawks 4 25      bulls
1 kites 2 -30   bulls kites
1 bulls 2 -30   kites
2 5             kites
3               bulls
1 kites 0 40
3
```

The registration list shows hawks above lions because of the rate. In the table, bulls and kites are tied, so the name decides. After kites gain 40 rate, they pass bulls.

## Understand The Problem

- A comparator returns true only when the first team stands higher.
- Names are unique, so the last comparison always separates two teams.

> **Note:** the registration list and the table are two different sets using one rule.

## Coming Up With The Solution

### Example 1: an overtake

Team `ant` wins: 2 points, rate 3. Team `bee` wins: 2 points, rate 9, so `bee` leads. Now `ant` plays a draw worth 0 points and rate 10. Erase the old `ant`, change it to 2 points and rate 13, insert it: `ant` leads.

**Why this example?** it shows that an element must leave the set before it changes.

### Brute force

Keep a list of teams and sort it again after each question. With `20000` teams and as many steps, that is billions of comparisons.

### Optimal

Write `operator()` that compares points (larger first), then rate (larger first), then name (smaller first). The set then treats two teams as the same only when all three match. A `map` from name to `Team` remembers the current values. For a match, erase the old value from the set, update the map's copy and insert it again, each in `O(log n)`. `begin()` is the leader and `rbegin()` the last team.

## Writing The Solution

Make one `TableOrder`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q log n) and the extra space is O(n).

Common mistake: returning `false` when points and rate tie, so the set silently drops a team, or changing the values before erasing, so the old row cannot be found.

**A set trusts your comparator completely, so make it compare everything that tells two items apart.**
