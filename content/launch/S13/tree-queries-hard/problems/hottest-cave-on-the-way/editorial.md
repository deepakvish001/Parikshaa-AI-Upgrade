## Problem

**Find the largest heat on a route while the heat of every cave changes with its own speed.**

```text
Input     Output
5 7       6
1 1 2 2   15
1 4 3     0
1 3 5     -6
2 4 3
1 5 -2
2 4 3
2 5 2
2 5 5
```

At minute 3 cave 4 has 6 and cave 3 has 5. At minute 5 cave 3 has overtaken it with 15 against 12, although neither speed was changed.

## Understand The Problem

- The heat never jumps; only the speed does.
- Time only goes forward, one minute for each line.
- Heat can be negative, so do not start a maximum with 0.

> **Note:** Heat reaches 5 billion, so 32 bits are not enough.

## Coming Up With The Solution

### Example 1: two caves in one chain

At minute 4 cave A has heat 20 and speed 2, cave B has heat 9 and speed 5. The lead is 11 and shrinks by 3 in every minute. After 3 minutes it is still 2, after 4 minutes B is hotter. So the match keeps A as its winner and writes down minute 4 + 11 // 3 + 1 = 8. Until minute 7 nobody has to look at this match.

**Why this example?** The result of a match is known in advance for some time.

### Brute force

Walk along each route: up to 50000 times 30000 caves.

### Optimal

Cut the mine into heavy chains, with a tournament tree on each. A match stores its winner and the first minute at which any match in its subtree can turn. A new speed plays the matches above this cave again. A question takes O(log n) nodes of each chain and repairs a node only if its minute has come, going down just where it must. When two caves change places, a slower one loses its match to a faster one, and between changes of speed this happens rarely enough: O(log² n) for each line on average.

## Writing The Solution

Read the input, call `hottestOnRoute`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hottest-cave-on-the-way-run]]

The time complexity is O((n + q) · log² n) and the extra space is O(n).

Common mistake: storing only the minute of the match itself, not the smallest one of the subtree.

**Do not ask who leads; ask how long the leader is safe.**
