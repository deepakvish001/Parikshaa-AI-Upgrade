## Problem

**After each change, find the quickest crew and flooded cave whose distance fits the pipe.**

```text
Input       Output
6 7         -1
1 1 2 2 3   -1
1 4 2 2     4
3 6         4
3 1         6
1 3 5 1     -1
4 1         -1
2 3
4 6
```

The crew in cave 4 reaches cave 1 at minute 2 + 2 = 4. The crew in cave 3 needs 5 + 1 = 6. With cave 1 dry, cave 6 is left for the crew in cave 3. Then this crew goes home.

## Understand The Problem

- A crew reaches only caves at most `r` tunnels away.
- The nearest crew is not always the best: it may be slow to start.
- Crews and water come and go in any order.

> **Note:** Things disappear, so a running minimum is not enough.

## Coming Up With The Solution

### Example 1: one centre with three branches

From the centre, crew A (a = 1, r = 3) is 2 away: cost 3, pipe left 1. Crew B (a = 6, r = 9) is 1 away: cost 7, pipe left 8. Water is 2 away. A has too little pipe left. B gives 7 + 2 = 9. New water at distance 1 gives 3 + 1 = 4 with A.

**Why this example?** The quicker crew has the shorter pipe, so cost alone cannot decide.

### Brute force

Measure all pairs after each line. With 7000 crews and 7000 flooded caves that is 49 million ways, 30000 times.

### Optimal

Split the mine at centres, so each cave has O(log n) of them. At a centre, water at distance `d` has index `d`, and a crew at distance `e` has index `r - e` and cost `a + e`. A pair fits if the index of the water is not larger. If both lie in the same branch, the way over the centre is only too long, so the pair may be missed or too dear here, but never too cheap; its true centre finds it. A segment tree by index joins the first water on the left with the cheapest crew on the right. Crews with the same index wait in a heap.

## Writing The Solution

Read the input, call `firstPumping`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-pipe-to-a-flooded-cave-run]]

The time complexity is O(n · log n + q · log² n) and the extra space is O((n + q) · log n).

Common mistake: putting a crew at index 0 when its pipe ends before the centre.

**For a minimum, a way that is too long does no harm, so nothing has to be subtracted.**
