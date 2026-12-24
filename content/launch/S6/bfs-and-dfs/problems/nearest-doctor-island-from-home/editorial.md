## Problem

**Find the closest doctor island, with the smallest number on a tie, and its rides.**

```text
Input     Output
7 6 1 2   4 2
6 4
1 3
1 2
3 6
2 4
4 5
6 7
```

Islands 3 and 2 are 1 ride from home. Islands 6 and 4 are 2 rides away, and both have doctors. So the answer is island 4 with 2 rides.

## Understand The Problem

- Closeness is counted in rides, not in island numbers.
- The island number only decides between equally close islands.
- No reachable doctor means -1.

> **Note:** The queue can meet island 6 before island 4 even though both are equally close.

## Coming Up With The Solution

### Example 1: a tie found in the wrong order

Take ferries 1-5 and 1-2 and doctors on 5 and 2. Both are 1 ride away. The queue may meet 5 first. Comparing pairs (1, 5) and (1, 2) picks island 2.

**Why this example?** It shows why stopping at the first doctor the queue meets is not safe.

### Brute force

Lower ride counts by reading all ferries again and again, then check each doctor. A long chain needs far too many readings.

### Optimal

Search from s with a queue and record each island's rides. Then walk through the doctor list once. Skip unreachable islands, and keep the best pair of rides and number.

## Writing The Solution

Read the input, call `nearestDoctor`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:nearest-doctor-island-from-hom-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: returning the first doctor island the queue touches.

**Get all distances first, then apply the tie rule.**
