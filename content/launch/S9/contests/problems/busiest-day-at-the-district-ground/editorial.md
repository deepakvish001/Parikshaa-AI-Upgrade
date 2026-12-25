## Problem

**Among days 1 to d, find the day on which the most athletes come.**

```text
Input       Output
5 8         6 4
2 3 2 6 5
```

The gaps 2, 2, 3 and 6 all divide day 6, so four athletes come then. Days 2 and 4 have only the two athletes with gap 2.

## Understand The Problem

- Athlete `i` comes on a day exactly when `p[i]` divides that day.
- A gap larger than `d` never matters.
- If every day is empty, the answer is `1 0`.

> **Note:** The number of athletes is up to 10^5, but the number of different useful gaps is at most d.

## Coming Up With The Solution

### Example 1: three gaps, one repeated

Take gaps 2, 4, 4 and d = 8. The gap 2 adds 1 to days 2, 4, 6 and 8. The gap 4 adds 2 to days 4 and 8. So day 4 has 3 athletes, and day 8 also has 3. The earlier day, 4, is the answer.

**Why this example?** It shows a repeated gap and a tie at the end.

### Brute force

Ask every athlete about every day. That is `n · d` = 5·10^10 checks, which is far too slow.

### Optimal

Turn the question around: each gap visits its own multiples. First store `same[g]`, the number of athletes with gap `g`. Then for each `g` with `same[g] > 0`, add `same[g]` to days g, 2g, 3g and so on. A gap walks `d / g` days, and the sum of `d / g` over all `g` is about `d · ln d`. At last scan the days and keep the first largest.

## Writing The Solution

Read the input, call `busiestDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:busiest-day-at-the-district-gr-run]]

The time complexity is O(n + d log d) and the extra space is O(d).

Common mistake: walking once for every athlete. With all gaps equal to 1 that is as slow as the brute force.

**Merge equal values before you walk their multiples.**
