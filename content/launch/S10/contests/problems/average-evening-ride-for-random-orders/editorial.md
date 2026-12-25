## Problem

**Find the average length of the shortest ride from the store through k random places, without returning.**

```text
Input   Output
3 2     111111117
1 3
1 5
```

With three places and two orders there are nine equally likely outcomes. Their shortest rides add up to 46.

## Understand The Problem

- The ordered places need exactly the roads on their paths from the store.
- A closed ride uses each needed road twice.
- Stopping at the last delivery removes the way home from the farthest place.

> **Note:** The order of the visits never has to be built. Only the roads and the largest distance matter.

## Coming Up With The Solution

### Example 1: a fork

Let the store have two arms of length 2 and 6, and let both arm ends be ordered. A closed ride is 2 · (2 + 6) = 16. The rider ends at the far end and saves 6, so the ride is 10. It goes 2 out, 2 back, then 6.

**Why this example?** The farthest place is the one to finish at, and the walk shows the saving.

### Brute force

Look at every set of ordered places, count the choices that give it, and try every visiting order. That is hopeless beyond a handful of places.

### Optimal

The shortest ride equals twice the needed roads minus the largest distance. Expectation is linear, so treat the two parts alone. A road with `s` places below it is needed unless all orders miss them. For the largest distance, sort the distances: the chance that all orders lie among the first `j` places is `(j/n)^k`, and the difference of two such values is the chance that the j-th is the largest.

## Writing The Solution

Read the input, call `eveningRide`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:average-evening-ride-for-rando-run]]

The time complexity is O(n log k + n log n) and the extra space is O(n).

Common mistake: sorting the distances after reducing them modulo the prime, or keeping them in 32 bits.

**Split a hard shortest ride into roads used twice minus one saved path.**
