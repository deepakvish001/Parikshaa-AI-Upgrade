## Problem

**Find the link to remove so that the network is a branching line again.**

```text
Input   Output
5       5 4
1 2
1 3
2 4
3 5
5 4
```

Only station 4 has two incoming links, so one of them must go. Without 5 4 the other links have no loop.

## Understand The Problem

- In a branching line every station except the head has one incoming link.
- The extra link either gives some station a second incoming link, or points into the head and makes a loop.
- It can also do both a second parent and a loop.

> **Note:** Among the links that work, the latest in the list wins.

## Coming Up With The Solution

### Example 1: the harder case

Take links `2 3`, `3 2`, `1 2`. Station 2 has parents 3 and 1. Set aside the later link `1 2`. The other two already form a loop between 2 and 3, so the loop is on the earlier parent's side. Remove `3 2`.

**Why this example?** Removing the later parent here would leave the loop in place.

### Brute force

Remove each link, starting from the last, and check the whole network. That is 60000 checks of 60000 links.

### Optimal

Look for a station with two incoming links and note the earlier and the later one. Now join the ends of all links except the later one with union find. If a link joins two stations already in one group, there is a loop: with a second parent, the earlier link is guilty; without one, this closing link is the last link of the loop in the list. If no loop appears, the later link is the answer.

## Writing The Solution

Read the input, call `extraLink`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-one-extra-railway-link-run]]

The time complexity is O(n α(n)) and the extra space is O(n).

Common mistake: always removing the later incoming link without checking for a loop.

**Split into cases by what broke: two parents, a loop, or both.**
