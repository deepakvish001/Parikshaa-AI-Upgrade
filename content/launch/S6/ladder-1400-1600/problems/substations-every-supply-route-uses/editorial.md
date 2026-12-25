## Problem

**List the substations that every route from the plant to the hospital uses.**

```text
Input   Output
5 5     1 4
1 2
1 3
2 4
3 4
4 5
```

There are two ways from 1 to 4, one through 2 and one through 3, and a single line from 4 to 5. Only 4 is on both.

## Understand The Problem

- A route follows lines only in their direction.
- Lines that lead away from the hospital do not count.
- The plant and the hospital are never listed.

> **Note:** All critical substations lie on one route, so their order is the same on every route.

## Coming Up With The Solution

### Example 1: a shortcut that jumps

Take lines 1 to 2, 2 to 3, 3 to 4 and 1 to 3. The order is 1, 2, 3, 4. The line from 1 jumps over 2, so 2 is not critical. Nothing jumps over 3, so 3 is critical. The answer is 1 substation, number 3.

**Why this example?** One line that skips a substation is enough to save the hospital when it fails.

### Brute force

Remove each substation and search from the plant again. With 60000 substations this is about 3.6 billion steps.

### Optimal

First keep only substations reachable from 1 and able to reach n. Put them in topological order, so every line goes from left to right. Every substation in the list then lies on some route. A route avoids the one at position `i` only by using a line that starts before `i` and ends after it. So while sweeping left to right, keep the furthest end of the lines seen. If it is not beyond `i`, no line jumps over `i`, and it is critical.

## Writing The Solution

Read the input, call `mustPass`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:substations-every-supply-route-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: forgetting to drop dead ends. A substation that leads nowhere sits in the order and looks like something a line jumps over.

**A node is compulsory when no edge crosses over its place in the order.**
