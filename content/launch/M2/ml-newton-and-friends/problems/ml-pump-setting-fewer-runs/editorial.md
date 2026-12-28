## Problem

**Search for a setting with miss 0 in two ways, one with the line through two readings and one with the slope meter, and spend no test run without need.**

```text
Input          Output
1              1.947368421 spent 4
2 1 3 0.01 4   2.166666667 spent 4
-4 0 1
```

Both ways may use 4 runs. The chord way ends at 1.947, close to the right setting 2, and the slope way at 2.167, because half of its runs went to the slope meter.

## Understand The Problem

- The program counts each call, so a value you need again must be kept.
- In `by_slope` the limit is checked twice, since a round may use two runs.
- A flat line never meets 0, so the search has to stop there.

> **Note:** One tangent step is better than one chord step, but two chord steps cost the same and together win more digits near the answer.

## Coming Up With The Solution

### Example 1: a pump with a square

Let f(x) = x squared - 9, x0 = 2, x1 = 5, tol 0.5. The misses are -5 and 16, the line meets 0 at 5 - 16 times 3 / 21 = 2.714 and the miss is -1.633. The next line, through 5 and 2.714, meets 0 at 2.926, where the miss is -0.439: found after 4 runs.

**Why this example?** It shows that the older point is dropped even though it lay on the other side.

### Brute force

Write every run in a list and read its end. The runs are the same, only the list grows; the real waste is running an old setting again.

### Optimal

Hold the last two settings and their misses. The next setting is the newest one minus its miss times the change in setting over the change in miss. Shift the pair and make exactly one new run. The slope way holds one setting and one miss.

## Writing The Solution

Read the input, call `by_chord`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(limit) and the extra space is O(1).

Common mistake: Calling `f` inside the formula several times. The answer is the same, but the runs double.

**Count what is costly, and never pay twice for the same number.**
