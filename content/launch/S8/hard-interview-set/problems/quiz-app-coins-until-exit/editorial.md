## Problem

**Find the most coins on a walk from screen 1 that ends on a Finish screen.**

```text
Input          Output
6 6 1          15
2 3 4 1 5 10
5
1 2
2 3
3 1
3 4
4 5
2 6
```

Screens 1, 2 and 3 form a cycle, so all three are collected. Then 3 leads to 4 and 5. The total is 2+3+4+1+5 = 15.

## Understand The Problem

- Links go one way only.
- A screen gives its coins once, however often you return.
- The walk must be able to stop on a Finish screen.

> **Note:** Cycles are what make this hard. Inside a group where every screen reaches every other, you can take everything.

## Coming Up With The Solution

### Example 1: one cycle and two branches

Screens 1 and 2 link to each other, 2 links to 3 and to 4, and only 4 has Finish. Coins are 1, 2, 9, 3. Group {3} cannot finish, so it is worth nothing to enter. Group {4} is worth 3. Group {1, 2} is 3 plus the best useful next group, 3, so 6.

**Why this example?** It has a tempting dead end with many coins.

### Brute force

Search every state of screen and visited set. The number of sets grows as 2^n, hopeless for 20000 screens.

### Optimal

Find the strongly connected groups. Tarjan's method closes a group only after every group it links to is closed, so values can be filled in that order. A group can finish if it holds a Finish screen or links to a group that can. Its value is then the sum of its coins plus the largest value among those next groups, or plus 0. Otherwise mark it -1. The answer is the value of the group of screen 1. Write the search with your own stack to avoid deep recursion.

## Writing The Solution

Read the input, call `mostCoins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:quiz-app-coins-until-exit-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: allowing the best path to end in a dead end that has no Finish screen.

**Shrink cycles first, then do simple DP on the chain of groups.**
