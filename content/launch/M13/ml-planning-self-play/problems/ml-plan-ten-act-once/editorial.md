## Problem

**Drive a cart that plans `H` pushes by trying `N` random plans a round, does the first push and plans again from the real place.**

```text
Input           Output
1               0.800000 -0.200000
2 2 1 3 1       0.800000 1.100000
0.5 0.5 1 0 0
1 1
0 0.1
0.8 -0.2
0 0.5
-0.5 -0.5
```

The plan (0.8, -0.2) reaches 0.8 and then 1.0, so it is the cheapest. A second later the cart is still rolling, and now braking with -0.2 is best.

## Understand The Problem

- The search starts from the last plan moved by one push, with a wide spread again.
- `draws` are the same in each second; the plans differ because `mean` and the start differ.
- Only the real cart feels `gust`.

> **Note:** Planning one push at a time looks cheap but is short-sighted: the cart arrives fast and cannot stop.

## Coming Up With The Solution

### Example 1: a cart that must stop

Place 0, speed 0, grip 1, goal 1 in all seconds, no price on pushes. The plan (1, 0) reaches 1 and then 2: cost 1. The plan (1, -1) reaches 1 and stays: cost 0. Both begin alike, but only the second plan makes the next second start with braking.

**Why this example?** The end of a plan is what tells good beginnings from bad ones.

### Brute force

One plan after another in Python loops. With 400 seconds and 80,000 draws there are 32 million model steps, and it takes many seconds.

### Optimal

Hold place, speed and cost of all plans in arrays of length `N` and loop only over the `H` pushes. A stable sort gives the plans to keep, and mean and spread are taken for each push over these rows.

## Writing The Solution

Read the input, call `follow_runner`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T I N H) and the extra space is O(N H).

Common mistake: Going on from the imagined place. Without a look at the real one the wind adds up and the cart drifts away.

**Plan far, act once, look again.**
