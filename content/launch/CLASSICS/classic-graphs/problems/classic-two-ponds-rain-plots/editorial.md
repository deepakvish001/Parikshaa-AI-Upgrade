## Problem

**Count the plots whose water can reach both ponds.**

```text
Input   Output
3 3     6
1 2 3
2 5 4
3 4 5
```

The 1 and the two 2s of the top left corner sit on the old pond, but cannot get down to the new pond. The other 6 plots reach both.

## Understand The Problem

- Water moves only between plots that share a side, never to a higher one.
- A plot on the top or left side is already at the old pond. One on the bottom or right side is at the new pond.
- The two routes of one plot are separate, so each pond can be checked on its own.

> **Note:** A route may turn in any direction, even away from the pond for a while.

## Coming Up With The Solution

### Example 1: a small hill

Take rows `1 2`, `2 3`. The top left plot (1) is on the old pond's side, but its neighbours are higher, so it cannot reach the new pond. The other three plots are on the bottom or right side or can flow to it, and can reach the old pond too. The answer is 3.

**Why this example?** It shows that being on one pond's side says nothing about the other pond.

### Brute force

Start a downhill search from every plot and see whether it touches both ponds. With 90000 plots that is up to about 8 billion visits, too slow.

### Optimal

Turn the flow around. Water goes from a plot to an equal or lower neighbour, so backwards we go from a plot to an equal or higher neighbour. Put all side plots of one pond into one search at the start. Every plot it reaches can send water to that pond. Do the same for the other pond and count the plots marked twice. Each plot is visited once per pond.

## Writing The Solution

Read the input, call `bothPonds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-two-ponds-rain-plots-run]]

The time complexity is O(n·m) and the extra space is O(n·m).

Common mistake: moving only up and left toward the old pond. Water may go down or right first and still arrive.

**When many starts ask about one target, search backwards from the target.**
