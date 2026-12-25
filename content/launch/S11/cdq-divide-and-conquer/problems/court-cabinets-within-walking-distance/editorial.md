## Problem

**For each question, count the files already placed within walking distance d.**

```text
Input     Output
6         1
1 2 3     2
1 5 5     2
2 3 3 1
1 4 3
2 3 3 2
2 4 4 2
```

The first question at (3, 3) with d = 1 sees only the file at (2, 3). After (4, 3) arrives, d = 2 sees two files; (5, 5) is at distance 4.

## Understand The Problem

- Distance is the sum of the two differences, not the larger one.
- Only earlier events count.
- A file exactly at distance d counts.

> **Note:** The reach of a question is a diamond, and a Fenwick tree likes straight rectangles.

## Coming Up With The Solution

### Example 1: one diamond with four tips

Take the clerk at (5, 5) with d = 3, so u = 10 and v = 0. Files (5, 8), (8, 5), (8, 8) have (u, v) = (13, −3), (13, 3), (16, 0). The first two have u ≤ 13 and v in −3..3, so they count. The third has u = 16 > 13.

**Why this example?** The tips lie exactly on the edges, where one-off mistakes show.

### Brute force

Measure the distance to every earlier file. With 34000 events that is about 144 million distances in the worst case.

### Optimal

|x − a| + |y − b| is the larger of |u − u'| and |v − v'|, with u = x + y and v = x − y. So the diamond is the square u in [U−d, U+d] and v in [V−d, V+d]. Count u up to U+d and subtract u up to U−d−1. Each part has three conditions: time, u and v. Split the step list by time into halves, merge by u, add files into a Fenwick tree over compressed v, and ask the v range.

## Writing The Solution

Read the input, call `filesNearby`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:court-cabinets-within-walking-run]]

The time complexity is O(q log^2 q) and the extra space is O(q).

Common mistake: counting the plain square in x and y, or subtracting u up to U−d.

**Manhattan distance turns into a square after you use x + y and x − y.**
