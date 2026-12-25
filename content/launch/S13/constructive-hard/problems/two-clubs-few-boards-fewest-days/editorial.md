## Problem

**Spread the games over the fewest days, with one game per player and at most k games on a day.**

```text
Input     Output
3 2 5 2   3
1 1       2 1 2 3 1
2 1
2 2
3 2
1 2
```

Player 2 of Wardha has 3 games, so 3 days are needed. The plan 2 1 2 3 1 has at most 2 games on each day.

## Understand The Problem

- A player with `g` games needs `g` days.
- `k` boards need at least `m / k` days, rounded up.
- The larger of the two numbers, `d`, can always be reached.

> **Note:** Games of the same two players are different games and need different days.

## Coming Up With The Solution

### Example 1: a crowded day

Take k = 2 and the games 1-1, 2-2, 3-3 on day 1 and 1-2 on day 2. The two days form the path 1-1, 1-2, 2-2 and the single game 3-3. Both have one more game on day 1. Swap the days of 3-3 alone: now each day has 2 games.

**Why this example?** It shows that a whole path changes its day without any clash.

### Brute force

Try every day for every game. Already 30 games are too many.

### Optimal

Place the games one by one on `d` days. Say day `p` is free for the first player and day `q` for the second. Follow the games of days `p` and `q` from the second player and swap the two days along this path. The clubs alternate on the path, so it never ends at the first player. Now day `p` is free for both. At the end some day may have more than `k` games. Then another day has fewer than `k`, because `m ≤ k · d`. The games of these two days form paths and rings. Rings and even paths have as many games on both days, so some odd path has one more on the crowded day. Swap it, and repeat.

## Writing The Solution

Read the input, call `planDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-clubs-few-boards-fewest-da-run]]

The time complexity is O(m · (a + b) + d · (a + m)) in practice, d is the number of days and the extra space is O((a + b) · d + m).

Common mistake: cutting a crowded day into two. The half empty days add up.

**Two colours along a path can always be swapped: first to make room, then to make the days even.**
