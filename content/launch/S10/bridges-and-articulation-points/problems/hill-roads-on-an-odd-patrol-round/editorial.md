## Problem

**For every road, decide whether some round with an odd number of roads uses it.**

```text
Input   Output
5 5     3
1 2     11100
2 3
3 1
3 4
4 5
```

The triangle is a round of 3 roads, so its roads get 1. The tail behind village 3 can never be walked in a round, so roads 4 and 5 get 0.

## Understand The Problem

- A round repeats no village, so two loops that touch at one village never form one bigger round.
- Two roads between the same villages are a round of 2, which is even.
- The answer is one character for every road, in input order.

> **Note:** A road can get `1` through a long way round, even when its own small loop is even.

## Coming Up With The Solution

### Example 1: an even loop with one shortcut

Take the square 1-2-3-4 and add the road 1-3. The square has 4 roads, but 1-2, 2-3, 3-1 is a round of 3, and so is 1-3, 3-4, 4-1. Every one of the 5 roads is in one of them, so the answer is `11111`.

**Why this example?** It shows that a road of an even loop can still be on an odd round.

### Brute force

Try all paths between the two ends of each road and look for an even one. The number of paths grows exponentially.

### Optimal

Group the roads so that two roads of one group always lie on a common round. These groups are the biconnected parts. A depth-first search finds them: the tree road into v starts a new group when `low[v] >= tin[p]`, else it joins the group of the road into p. A non-tree road belongs to the group of its lower end. The key fact: inside one group, if any odd round exists, every road lies on an odd round, because a road can reach the odd round by two separate paths, and one of the two ways round it has odd length. A group has an odd round exactly when some non-tree road joins depths with an even difference.

## Writing The Solution

Read the input, call `oddRoundRoads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hill-roads-on-an-odd-patrol-ro-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: using the bridge test to split the groups. Loops that meet at one village then get mixed.

**Odd rounds are a property of a whole biconnected group.**
