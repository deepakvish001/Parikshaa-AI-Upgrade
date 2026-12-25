## Problem

**Put a transformer at a house of the stretch so that load times distance is smallest.**

```text
Input      Output
4 3        3 44
2 5 9 20   2 22
1 1 1 3
2 1 4
1 4 1
2 1 4
```

Loads 1, 1, 1, 3 have total 6. Half of it is reached at house 3, with loss 44. After one load changes, the best house is 2 with loss 22.

## Understand The Problem

- Loss is each load times its distance to the chosen house.
- Loads change between questions.
- Ties go to the leftmost house.

> **Note:** The middle house by count or the average position is not the answer, because loads pull the point.

## Coming Up With The Solution

### Example 1: one heavy house

Houses at 10, 20, 30 and 100 with loads 1, 1, 1 and 50. The heavy house holds more than half of the load, so the transformer stands there. Moving left by one metre saves 3 units and costs 50.

**Why this example?** It shows that distance does not decide, the split of load does.

### Brute force

Try each house of the stretch and add up the loss. This is far above a billion steps for large questions.

### Optimal

Stand at a house and move right by one metre. The loss changes by the load on the left minus the load on the right. So it falls while the left load is under half of the total. The best leftmost house is the first one where twice the load from `l` reaches the total. In a Fenwick tree of loads, the target is the prefix before `l` plus half of the total, rounded up, and a descent finds it. Keep a second tree of `w · p`. For the left side the loss is `p[s] · W - S`, and for the right side `S - p[s] · W`. All loads zero means answer `l`.

## Writing The Solution

Read the input, call `transformerSpots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:transformer-spot-for-stretch-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: not handling a total load of 0, where the search can leave the stretch.

**The best point on a line is where half of the weight is on each side.**
