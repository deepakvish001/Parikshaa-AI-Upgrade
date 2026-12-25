## Problem

**Add, over all walks, the number of lines the guide says.**

```text
Input   Output
5       22
ab.ba
```

In `ab.ba`, tanks 1, 2, 4 and 5 get a line on 5, 8, 4 and 5 walks. The sum is 22.

## Understand The Problem

- A walk is a pair of a start and an end, so there are about 20 billion walks for the longest row.
- A line is tied to one tank and one walk, so the total can be counted tank by tank.
- Empty tanks never get a line and never change the memory.

> **Note:** The total can reach about 10^15, so it needs a 64-bit integer.

## Coming Up With The Solution

### Example 1: two equal fish with a gap

Take `c.c`. Tank 1 gets a line when the walk starts at tank 1: 1 start times 3 ends is 3. Tank 3 gets a line only when the walk starts after tank 1: 2 starts times 1 end is 2. The total is 5.

**Why this example?** The gap is empty, so it is the earlier fish and not the neighbour that decides.

### Brute force

For every start walk to the right and keep the last kind and the lines so far. Each step is one walk, so it needs about 20 billion steps.

### Optimal

Swap the two sums: for each tank count its walks. Tank `i` gets a line if the walk contains `i` and the guide has not just seen the same kind. Let `j` be the nearest tank with fish on the left. If it has the same kind, the start must be in `j+1` to `i`, which gives `i - j` starts. Otherwise all `i` starts work, because a start after `j` makes `i` the first, and a start at or before `j` shows a different kind just before. The end can be any of `n - i + 1` tanks. One pass with the last position and kind is enough.

## Writing The Solution

Read the input, call `guideLines`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:aquarium-guide-lines-every-wal-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: Treating `.` as a kind, or letting it clear the last kind.

**When a total runs over all subarrays, ask what each position adds.**
