## Problem

**Find the fewest and the most metal bags that fit all readings and all opened bags.**

```text
Input      Output
8 2        2 4
11111110
00010000
```

Bags 1, 2, 3 and 5 are allowed. All four together give the most. Bags 3 and 5 are enough.

## Understand The Problem

- A silent reading bans its whole window.
- An opened bag bans only itself.
- A beep needs at least one allowed metal bag in its window.

> **Note:** Adding an allowed bag never spoils a silent reading.

## Coming Up With The Solution

### Example 1: one forbidden place in the middle

Take 5 bags, r = 2, all beeps and bag 3 opened. One bag at position 3 would have been enough, but it is banned. Bag 2 reaches bags 1 to 4 and misses bag 5, so two bags are needed.

**Why this example?** It shows why dividing the number of beeps by the window length is not enough.

### Brute force

Trying every set of metal bags costs 2 to the power n.

### Optimal

First find the allowed bags with prefix counts of silent readings. If all of them are metal, every possible beep that can happen happens, so their number is the maximum. For the minimum, scan beeps from the left. The first unexplained one needs a bag in its window; the rightmost allowed one covers at least as much as any other. If there is none, print -1.

## Writing The Solution

Read the input, call `metalRange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:arch-beeps-how-many-metal-bags-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting to check that the chosen bag is really within r of the beep.

**To touch windows of equal size with few points, take each point as far right as you can.**
