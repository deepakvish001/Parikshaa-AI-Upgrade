## Problem

**Find the smallest pass level with which island n is at most k rides away.**

```text
Input   Output
5 6 2   7
1 2 3
2 3 3
3 5 3
1 4 7
4 5 6
2 5 9
```

The route of 3 cheap ferries is too long. The route 1, 4, 5 has 2 rides and its highest level is 7. No pass below 7 gives a route of 2 rides.

## Understand The Problem

- A pass allows all ferries up to its level.
- Two things limit Gopal: the level of the ferries and the number of rides.
- Only levels that appear on some ferry can be the answer, apart from 0 when n is 1.

> **Note:** Picking cheap ferries first may give a route that is too long.

## Coming Up With The Solution

### Example 1: a cheap long way and a dear short way

Take 1-2, 2-3, 3-4 of level 2 and 1-4 of level 8, with k = 2. Level 2 gives 3 rides, too many. Level 8 gives 1 ride. So the answer is 8.

**Why this example?** The smallest level that connects the two islands is not the answer here.

### Brute force

Try each level from the smallest with a full queue search. With 40000 different levels that is over a billion steps.

### Optimal

If level L works, any higher level works, because no ferry is taken away. So binary search over the sorted levels. For one level, run a queue search from island 1 that skips higher ferries, and check that island n is at most k rides away. Check the highest level first to find the -1 case.

## Writing The Solution

Read the input, call `cheapestPass`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cheapest-pass-within-ride-limi-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: finding the smallest level that only connects the islands, and forgetting k.

**When a bigger budget can only help, binary search the budget.**
