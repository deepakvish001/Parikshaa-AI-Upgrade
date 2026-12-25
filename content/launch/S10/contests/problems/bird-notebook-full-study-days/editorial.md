## Problem

**Cut a list into blocks of at most L to get the most points minus block costs, with the fewest blocks.**

```text
Input     Output
3 1 3 2   9 3
1
5
1 1 1
```

With L = 3 and one kind needing one sighting, three single days give 3 · (5 - 2) = 9.

## Understand The Problem

- A kind scores only with exactly the needed count inside one day.
- Every day costs C, even a day with no points.
- Ties in score go to fewer days.

> **Note:** The score can be negative, because the whole notebook must be cut.

## Coming Up With The Solution

### Example 1: one kind that needs two sightings

Look at the sightings 1 1 1 with need 2 and worth 5. When the second arrives, the block that starts at 0 gains 5. When the third arrives, start 1 now has two and gains 5, while start 0 has three and loses 5.

**Why this example?** It shows the two ranges that change for one new element.

### Brute force

Trying every start for every end costs n · L steps, about 5 billion here.

### Optimal

Keep a segment tree over the start j of the last day, holding best[j] - C + points of the block j+1..i. When kind s appears at i, its count changes only for starts before i. The starts that now have exactly need_s form the range between two earlier places of s: add worth_s. The starts that now have need_s + 1 form the range just before it: subtract worth_s. The next best is the maximum over starts i-L..i-1. Store score · 2^18 - days as one number, so that the same maximum also picks the fewest days.

## Writing The Solution

Read the input, call `bestDays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bird-notebook-full-study-days-run]]

The time complexity is O(n log n) and the extra space is O(n + m).

Common mistake: adding the points when the count reaches the need and forgetting to remove them one sighting later.

**When a right end moves, ask which left ends change.**
