## Problem

**Count the last stops whose route changes side at most k times.**

```text
Input                    Output
10                       2
1 2 3 4 5 -1 6 -1 -1 7
1
```

Routes to stops 4 and 6 never change side. The route to stop 7 changes side twice, so with k = 1 the count is 2.

## Understand The Problem

- Left and right are the sides of the roads.
- Only last stops are counted.
- The first road has nothing to differ from.

> **Note:** A switch compares two roads next to each other, not the number of right roads.

## Coming Up With The Solution

### Example 1: a zigzag route

A route right, right, left, left has one switch: only at the third road. A route right, left, right has two, although it has fewer roads.

**Why this example?** Counting right turns would give the wrong number for both.

### Brute force

Find each last stop's route by searching from the main stop, then count. It is correct, but with 5000 last stops in a tree of 10000 that is about 50 million steps.

### Optimal

The number of switches of a route can be built one road at a time. You only need the side of the last road and the count so far. Carry both down the recursion: going left after a right road adds 1, and the other way round. At the main stop there is no last road, so nothing is added. At a stop with no roads, answer 1 if the count is at most k. Add the answers of the two sides.

## Writing The Solution

Read the input, call `easyLastStops`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:last-stops-with-few-direction-run]]

The time complexity is O(n) and the extra space is O(h), h is the height.

Common mistake: counting the first road as a switch.

**Carry down exactly what the next step needs.**
