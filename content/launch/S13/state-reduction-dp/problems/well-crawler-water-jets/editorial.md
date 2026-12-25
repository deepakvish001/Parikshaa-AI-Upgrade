## Problem

**Find the fewest hauls that keep the crawler off the hit levels at every minute.**

```text
Input     Output
4 4 2     1
3 1 2 3
2 1 2
2 2 4
1 3
```

At minute 1 levels 1, 2 and 3 are all hit, so a haul to level 4 is forced. After it, free moves over levels 4, 3 and 2 are enough.

## Understand The Problem

- A jet matters only at its own minute.
- A haul may end on any level, but that level must be dry at that minute.
- The answer is `-1` only when one minute hits every level.

> **Note:** The levels go up to a billion, so no array over levels is possible.

## Coming Up With The Solution

### Example 1: five levels

Take 5 levels, start 3. At minute 1 level 3 is hit, so levels 2 and 4 cost 0 hauls. At minute 2 levels 1 to 4 are hit. Level 5 is one step from level 4, so it still costs 0. At minute 3 levels 4 and 5 are hit: no free level is left. One haul opens levels 1, 2 and 3.

**Why this example?** It shows a set that has two parts, moves to one side and then starts again.

### Brute force

Keep the hauls for every level and minute. With a billion levels and 100000 minutes this is hopeless.

### Optimal

If the best level costs `h`, one haul reaches any dry level, so all values are `h` or `h + 1`. Keep only the levels with `h`. Store the gaps between them. A gap loses at least one level per minute, and only hits add levels to gaps. So the total work over all minutes is about the number of hits, plus two gaps at the walls. When one gap covers the well, add a haul and take the dry levels of this minute.

## Writing The Solution

Read the input, call `fewestHauls`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:well-crawler-water-jets-run]]

The time complexity is O(t + S log S), S is the number of all hits and the extra space is O(S).

Common mistake: leaving two touching gaps apart. They would shrink in the middle, where no good level is.

**When a single step reaches everything, only the best value and its set matter.**
