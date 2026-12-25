## Problem

**For every workshop, count the days on which open lanes join it to workshop 1.**

```text
Input     Output
4 3 5     5 3 2 0
1 2 1 3
2 3 2 5
3 4 4 4
```

The lane 1-2 closes after day 3, so from day 4 the hall stands alone. Workshop 2 gets days 1 to 3, workshop 3 gets days 2 and 3, and workshop 4 never gets gold.

## Understand The Problem

- Days are separate: the connection is checked inside one day.
- A lane may repeat, and lanes may form circles.
- The answer is asked for all workshops, not for chosen pairs.

> **Note:** Lanes only ever open for one stretch each, and all of them are known from the start.

## Coming Up With The Solution

### Example 1: credit that arrives before a merge

Let the hall be alone on day 1, so it gets credit 1. On day 2 it joins workshop 2 under it, and we set credit of 2 to 0 minus 1, which is -1. The day adds 1 at the hall, now 2. Undoing the merge adds 2 to workshop 2, giving 1. That is right: one day.

**Why this example?** It shows why the root's old credit is taken away at the merge: those days must not reach the newcomer.

### Brute force

Search from the hall on each day. That is 30000 days times about 60000 work.

### Optimal

Store each lane on the O(log D) segment tree nodes that cover its days. Walk the tree with a union-find that joins by size and never compresses paths, so each merge can be undone. At a leaf, add 1 to the credit of the hall's root. A workshop's days are the sum of credits on its way to the root, and the two credit rules at merge and undo keep this true. At the end every workshop is its own root.

## Writing The Solution

Read the input, call `reachDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:guild-hall-gold-messenger-days-run]]

The time complexity is O((m log D + D) log n) and the extra space is O(n + m log D).

Common mistake: compressing paths, which makes a merge impossible to undo.

**To add something to a whole group that will later split, add it at the root and settle it on undo.**
