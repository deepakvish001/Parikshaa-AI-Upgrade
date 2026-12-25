## Problem

**Find the stops from which the farthest stop is as near as possible.**

```text
Input   Output
6       2 3
1 2
2 3
3 4
2 5
3 6
```

Stops 2 and 3 are at most 2 roads from any stop. Stops 1, 4, 5 and 6 need 3 roads for their farthest stop.

## Understand The Problem

- The reach is the height of the tree if that stop is the root.
- There are one or two answers, never more.

> **Note:** The answers are the middle of a longest path, so two only when that path has an odd number of roads.

## Coming Up With The Solution

### Example 1: a long path with a side stop

Take the path 1-2-3-4-5 with stop 6 joined to 2. The end stops 1, 5 and 6 go first. Then 2 and 4 are ends and go. Only stop 3 is left, so it is the answer.

**Why this example?** It shows that stops leave in rounds, and the side stop does not move the middle.

### Brute force

Search from every stop and note the farthest distance. With 50000 stops this is billions of steps.

### Optimal

A leaf is never a better root than its neighbour. So remove all leaves at once, which lowers the height of every remaining choice by one. Keep the degree of each stop, and when it drops to 1 put it in the next round. Stop when at most two stops remain; sort them and return. Every road is handled a constant number of times, so the time is O(n).

## Writing The Solution

Read the input, call `bestDepots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-bus-depot-shortest-tre-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: removing leaves one by one without rounds, or stopping only when one stop remains.

**The centre of a tree is what is left after peeling it evenly.**
