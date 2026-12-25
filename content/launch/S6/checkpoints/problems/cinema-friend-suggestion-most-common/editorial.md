## Problem

**Among members who are not yet friends of s, find the one sharing the most friends with s.**

```text
Input   Output
5 5 1   4 2
1 2
1 3
2 4
3 4
3 5
```

Member 1 has friends 2 and 3. Both know member 4, so 4 shares two friends. Only 3 knows member 5.

## Understand The Problem

- The pairs are two-way, so each pair goes into both friend lists.
- A member with no common friend is never suggested.
- `s` and the friends of `s` are never suggested.

> **Note:** The answer is always someone two steps away from `s`. Members farther away share no friend with `s`.

## Coming Up With The Solution

### Example 1: a shared friend and a tie

Take s = 1 with friends 2 and 3. Friend 2 also knows 5, and friend 3 also knows 4. Both 4 and 5 are met once. The smaller number wins, so the answer is 4 with 1 common friend.

**Why this example?** It shows the tie rule, and it shows that walking the lists also meets s itself, which must be thrown away.

### Brute force

For every member, compare its set of friends with the set of s. Building and comparing sets for 100000 members does a lot of useless work, mostly for members who share nothing.

### Optimal

Think from the side of `s`. Every common friend is a friend `f` of `s`. So walk the list of each such `f` and add one to the counter of every name in it. Then reset the counters of `s` and of the friends of `s`. Finally scan members from 1 to n and keep the largest counter, changing only when it is strictly larger.

## Writing The Solution

Read the input, call `suggestFriend`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cinema-friend-suggestion-most-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: forgetting to remove direct friends, who often have the largest counter.

**To count paths of two steps, walk the neighbours of the neighbours and add one each time.**
