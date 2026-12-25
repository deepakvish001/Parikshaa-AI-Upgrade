## Problem

**Find the fewest hours that always tell the safe level, with k ropes.**

```text
Input     Output
5 2 1 3   6
```

For 5 levels, 2 ropes and times 1 and 3, the safe level has 6 possible values. In 5 hours at most 4 of them can be told apart, and in 6 hours 6 of them.

## Understand The Problem

- `S` can be 0, so there are `n + 1` possible answers.
- A rope that holds is used again; a rope that snaps is lost.
- You must be ready for the worse result of every test.

> **Note:** With one rope left you can only climb level by level. More ropes allow bigger jumps.

## Coming Up With The Solution

### Example 1: why the first level is not the middle

Take 2 ropes, both times 1, and 6 levels. With 3 hours the first test is level 3: if it snaps, one rope climbs levels 1 and 2; if it holds, 2 ropes search levels 4 to 6 in 2 more tests. So 3 hours are enough for 7 answers.

**Why this example?** The two sides of a test can tell different numbers of values apart, so the split is not half and half.

### Brute force

For every number of possible answers and every number of ropes, try every first level and take the worse side. This needs about n² · k steps, hopeless for n = 10^8.

### Optimal

Turn the question round. Let `G(T, c)` be how many values of S can be told apart in T hours with c ropes. One test splits them into two groups. If the rope holds, `T − a` hours and c ropes remain; if it snaps, `T − b` hours and `c − 1` ropes. Choose the level so that each side gets exactly what it can handle: `G(T, c) = G(T − a, c) + G(T − b, c − 1)`. A test needs both results to fit, so when `T < max(a, b)` the count is 1, and with no ropes it is 1 too. Grow T until `G(T, k) ≥ n + 1`. T stays near a few million, and only the last 101 times are kept.

## Writing The Solution

Read the input, call `quickestTest`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ropeway-rope-strength-with-spa-run]]

The time complexity is O(T · k), T is the answer and the extra space is O(max(a, b) · k).

Common mistake: finding the number of tests as if both results cost the same. A snap and a hold can have very different prices.

**When the answer is small but the size is huge, ask how much size a given answer can handle.**
