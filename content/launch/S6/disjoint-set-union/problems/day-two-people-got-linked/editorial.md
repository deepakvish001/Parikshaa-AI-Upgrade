## Problem

**For each pair of members, say which friendship first linked them and how big the group became.**

```text
Input   Output
5 4 3   3 4
1 2     2 2
3 4     4 5
2 4
4 5
1 3
3 4
1 5
```

Friendships 1 and 2 make two pairs. Friendship 3 joins them into four, so 1 and 3 answer 3 4. Members 3 and 4 were already linked at friendship 2, when their group had 2.

## Understand The Problem

- Friendships are numbered from 1 in input order, even useless ones.
- The size is taken right after the linking friendship, not at the end.
- Self questions and never linked pairs have fixed answers.

> **Note:** Later friendships can grow a group but cannot change when two members first met in it.

## Coming Up With The Solution

### Example 1: an old link inside a group that keeps growing

Friendships 2-3, then 4-5, then 3-5, then 5-6. Members 2 and 4 are first linked by the third one, and their group then has 4 members. The fourth friendship grows it to 5 but leaves the answer alone.

**Why this example?** It separates the moment of linking from the final state of the group.

### Brute force

Replay the friendships from the start for every question until the two labels match. With tens of thousands of each, this is hopeless.

### Optimal

Build one forest. Join the smaller root under the bigger one and never compress paths, so every depth stays within about 17. On the new link write the friendship number and the size of the joined group. For a question, climb from the two members, always moving the side whose next link has the smaller number. When they meet, the last link climbed gives both answers. If the older side has no link, they are never linked.

## Writing The Solution

Read the input, call `firstLinked`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:day-two-people-got-linked-run]]

The time complexity is O((m + p) · log n + n) and the extra space is O(n).

Common mistake: compressing paths, which destroys the times stored on the links.

**Union by size alone keeps the trees shallow and keeps their history.**
