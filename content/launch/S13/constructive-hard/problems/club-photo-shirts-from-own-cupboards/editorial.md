## Problem

**Give every member one of their own colours so that rivals differ, or print -1.**

```text
Input     Output
5 6       4 9 7 8 7
1 2
2 3
3 4
4 5
5 1
2 4
2 4 7
3 7 8 9
2 7 8
3 7 8 9
2 7 9
```

Member 1 owns colour 4 and rival 2 does not. After member 1 wears 4, member 2 has three colours for only two open rivals. So member 2 can go last.

## Understand The Problem

- A member who chooses before at least one rival always finds a colour: fewer rivals are dressed than colours owned.
- So only the last member is in danger, and this one needs a spare colour.

> **Note:** Without any one member the club stays linked, so we may dress one member first.

## Coming Up With The Solution

### Example 1: equal sets

Take the ring 1-2-3-4 with colours 5 and 6 for all. Member 1 takes 5, members 2 and 4 take 6, member 3 takes 5. In a ring of five the last member sees both colours.

**Why this example?** It shows that equal sets need a separate look.

### Brute force

Try all colours member by member. For 10000 members this never ends.

### Optimal

The last member is the root, and the others choose from far to near, each before the next one on the way to the root. If somebody owns a spare colour, this is the root. Else find rivals `u`, `v` where `u` owns a colour that `v` lacks: `u` wears it and `v` is the root. Else all sets are equal. A full club and an odd ring are impossible. Otherwise give one colour to two members who are not rivals but share a rival, the root. The rest must stay linked. Try member 1 with a member two steps away. If this cuts the club, some two rivals of member 1 work.

## Writing The Solution

Read the input, call `pickShirts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:club-photo-shirts-from-own-cup-run]]

The time complexity is O(28 · m) at most, 28 is the number of pairs among 8 rivals and the extra space is O(n + m).

Common mistake: not checking that the rest stays linked. Then some members never get a turn.

**A greedy needs only one spare choice, at the very end: look for it or make it.**
