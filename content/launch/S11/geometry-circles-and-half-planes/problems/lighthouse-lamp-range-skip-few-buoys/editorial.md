## Problem

**Cover all buoys except at most k with the smallest circle.**

```text
Input   Output
4 1     2.000000000
0 0
4 0
2 1
100 0
```

The far buoy forces a huge range. Once it is skipped, the circle on the other three has radius 2.

## Understand The Problem

- The lamp may be anywhere, not only on a buoy.
- A buoy exactly at distance r is lit.
- Skipping buoys never needs a larger range, so skipping exactly k is as good as at most k.

> **Note:** k is tiny, at most 3. This is the clue.

## Coming Up With The Solution

### Example 1: two far buoys at one spot

Take buoys (0,0), (2,0), (1,1) and two buoys at (100,100), with k = 2. The first circle is held by (100,100) and one near buoy. Removing one copy of (100,100) changes nothing, but then the other copy is on the rim and is removed too. The circle of the three near buoys has radius 1.

**Why this example?** It shows why a greedy that removes the most helpful buoy fails: the first removal helps nothing by itself.

### Brute force

Try every set of k buoys and find the circle of the rest. With 30000 buoys and k = 3 there are about 4 thousand billion sets.

### Optimal

Build the smallest circle with the randomised method. It is held by at most three rim buoys. If a choice of dark buoys keeps all three lit, its circle must cover them, so it is not smaller than this one. So a better answer drops one of the three. Try each, and repeat with k − 1. At most 1 + 3 + 9 + 27 = 40 circles are built, each in expected linear time.

## Writing The Solution

Read the input, call `smallestRange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lighthouse-lamp-range-skip-few-run]]

The time complexity is O(3^k · n) expected and the extra space is O(k · n).

Common mistake: picking the buoy to drop greedily, or dropping the buoys farthest from a centre.

**When a few items may be ignored, branch only on the items that hold the answer in place.**
