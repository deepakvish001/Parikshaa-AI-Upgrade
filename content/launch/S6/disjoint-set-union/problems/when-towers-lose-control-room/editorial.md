## Problem

**For each tower, find the first fall after which it can no longer reach tower 1.**

```text
Input     Output
7 5 4     -1 2 2 2 1 0 0
1 2
2 3
3 4
1 5
6 7
5 2 6 4
```

Tower 5 is lost at fall 1. Fall 2 removes tower 2, so towers 2, 3 and 4 are all lost then. Towers 6 and 7 are joined only to each other, so they get 0. Tower 1 stays heard.

## Understand The Problem

- A tower can be lost long before it falls, or never.
- Fallen towers block the paths through them.
- The answer is the first such fall, and it never gets reversed.

> **Note:** Because towers only fall, once lost a tower stays lost.

## Coming Up With The Solution

### Example 1: a branch behind one weak tower

Cables 1-2, 2-3, 2-4, and towers 2 then 3 fall. Start with 2 and 3 down: only tower 1 is heard. Stand 3 up: it still has no path. Stand 2 up: towers 2, 3 and 4 all reach tower 1, so each gets 1.

**Why this example?** Tower 3 falls second but was lost at the first fall, which the reverse order gets right.

### Brute force

After each fall, search again from tower 1 and record the towers newly missing. With 50000 falls that is far too slow.

### Optimal

Read the story backwards. Begin with all the fallen towers down, join the standing ones, and mark those with tower 1 as -1. Then stand the towers up from fall d to fall 1. Each time a set merges into the set of tower 1, write k on all its members. A member list per leader makes this cheap, since every tower is labelled once. Those never labelled keep 0.

## Writing The Solution

Read the input, call `lostAfter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:when-towers-lose-control-room-run]]

The time complexity is O((n + m) · α(n)) and the extra space is O(n + m).

Common mistake: labelling only the tower that was stood up and not the towers behind it.

**Deletions backwards are additions, and union-find loves additions.**
