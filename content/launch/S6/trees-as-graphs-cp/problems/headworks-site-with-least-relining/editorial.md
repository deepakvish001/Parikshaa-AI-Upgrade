## Problem

**Find the surveyed site from which the fewest metres of channel need their slope reversed.**

```text
Input   Output
5 3     5 4
2 4 5
1 2 4
3 2 6
3 4 2
5 3 1
```

From junction 5 the water goes 5 to 3, 3 to 4, 3 to 2 as built, and only 2 to 1 is against the slope, 4 m. That is cheaper than junctions 2 and 4.

## Understand The Problem

- A channel needs work only if it flows toward the headworks.
- Only listed sites can be chosen.
- The cost is counted in metres, not in channels.

> **Note:** In a tree the route to every junction is fixed, so each channel has one needed direction.

## Coming Up With The Solution

### Example 1: moving the headworks one step

Take channels 1 to 2 (4 m) and 3 to 2 (6 m). From junction 1 the second channel is wrong: 6 m. Move to 2: channel 1-2 now points inward, so add 4, total 10. Move on to 3: channel 3-2 becomes right, so remove 6, total 4.

**Why this example?** One step changes one channel only, which you can check by hand.

### Brute force

For every site walk the whole tree and add the wrong channels. With 40000 sites this is over a billion steps.

### Optimal

Root at junction 1 and add the lengths of channels that point upward. Then visit in breadth-first order: the cost of child `x` is the cost of its parent plus `len` if the channel goes parent to child, else minus `len`. Take the cheapest listed site.

## Writing The Solution

Read the input, call `bestSite`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:headworks-site-with-least-reli-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: looking for the cheapest junction and forgetting the list of sites.

**Rerooting: move the root across one edge and update only what that edge changes.**
