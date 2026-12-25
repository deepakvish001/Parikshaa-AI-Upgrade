## Problem

**Find the smallest battery that lets Farida reach junction n within T minutes.**

```text
Input     Output
5 5 14    6
3 2 3 4
1 2 6
2 5 6
1 3 5
3 4 5
4 5 5
```

With B = 5 the walk through rooms 3 and 4 takes 15 minutes, more than 14. With B = 6 the walk through room 2 takes 12.

## Understand The Problem

- A battery limits each stretch between two charges; `T` limits the whole walk.
- Only charging rooms refill. Other junctions change nothing.
- The answer is `-1` when even an endless battery is too slow.

> **Note:** A bigger battery never hurts, so the working values of B form one unbroken range.

## Coming Up With The Solution

### Example 1: a side trip

Take tunnels 1-2 and 2-3 of 5 minutes, and a room at junction 4 joined to 2 by 1 minute. With `T = 100`, she goes 1, 2, 4, 2, 3. The stretches are 6 and 6, so B = 6 is enough, and the walk takes 12 minutes. With `T = 10` the side trip does not fit, and B must be 10.

**Why this example?** The same map gives two answers. Both the stretch and the total time matter.

### Brute force

Guess B and search over (junction, battery left). One junction can be reached with thousands of different amounts of light, so on large maps each guess is very slow.

### Optimal

A walk is a chain of stretches, each from a stop (junction 1, n or a room) to the next one. Each stretch can be replaced by the shortest path between those stops: it uses less battery and less time. So compute these distances once, one Dijkstra per stop. For a guess B, keep links of length at most B and find the shortest path from 1 to n on this small graph of at most 202 stops; it works if the length is at most `T`. The answer is always one of the computed distances, so binary search over them.

## Writing The Solution

Read the input, call `smallestBattery`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:smallest-headlamp-battery-thro-run]]

The time complexity is O(k · m log n + k² log k) and the extra space is O(n + m + k²).

Common mistake: taking the shortest walk and reading its longest stretch. A longer walk may pass more rooms.

**Shrink the graph to the places where the state resets, then binary search the capacity.**
