## Problem

**Find the smallest and largest final number of pond 1, or report that no move works.**

```text
Input   Output
4       0 4
4 0 9
0 2 3
2 1 5
2 1 1
1 2
1 3
3 4
```

Pond 2 takes at least 2 ducks from pond 1, and pond 3 can exchange ducks with it in either direction.

## Understand The Problem

- `a[i]` is the only supply of pond `i`: arrivals cannot fly on.
- Only the net flow of each channel matters.
- The final number is `a` plus what comes in minus what goes out.

> **Note:** Sending ducks both ways over one channel is never useful.

## Coming Up With The Solution

### Example 1: a chain of three

Ponds 1, 2, 3 in a line. Pond 3 has 3 ducks and must end empty, so it sends 3 to pond 2. Pond 2 has 0, so it cannot send anything on, and pond 1 gets nothing.

**Why this example?** It separates this from water that can flow any distance.

### Brute force

Try every flow on every channel. The flows go up to a billion on 20000 channels.

### Optimal

Root at pond 1. Let f be the net number a pond sends up; the possible f form an interval, since the rules are convex. From the children's intervals take the least and most that come in, and the least and most that go out. The pond fails if the least out exceeds a, or the least in exceeds high. The smallest f is a + leastIn - min(a, mostOut) - high. The largest is a - leastOut + min(0, mostIn - low), because what is sent up must be the pond's own ducks. At the root f is 0, which gives the range.

## Writing The Solution

Read the input, call `pondRange`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:duck-ponds-one-dawn-flight-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: letting a duck that arrived fly on again.

**On a tree, pass the set of possible edge flows upwards.**
