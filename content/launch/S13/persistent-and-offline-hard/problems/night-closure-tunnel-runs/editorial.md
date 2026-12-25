## Problem

**Count the runs `l..r` of tunnels that can be closed so that at most `k` groups of caves are left.**

```text
Input   Output
5 6 2   14
1 2
2 3
3 1
3 4
4 5
5 2
```

The runs from tunnel 1 can go up to tunnel 3. Then cave 1 is alone and the other four caves are joined by the tunnels 4, 5 and 6.

## Understand The Problem

- Open are the tunnels `1..l-1` and `r+1..m`: a prefix and a suffix.
- A part of a safe run is safe too, because more tunnels are open.
- The answer can pass 2^31, so use a 64-bit number.

> **Note:** For each `l`, only the largest safe `r` matters. It gives `r - l + 1` runs.

## Coming Up With The Solution

### Example 1: a ring of three caves

Take the tunnels 1-2, 2-3, 3-1 and `k = 1`. Any single tunnel can be closed, but not two. The largest safe `r` for `l = 1, 2, 3` is 1, 2, 3, so the answer is 3.

**Why this example?** The border `r` moves only to the right when `l` grows. Everything below uses this.

### Brute force

For each `l`, build the groups again. This is about `m^2`, or 5 · 10^9 steps.

### Optimal

Call the border `best(l)`. Take the middle `l`, add the prefix tunnels up to `l - 1`, and then add tunnels from the right until at most `k` groups are left. This gives `best(l)`. Smaller `l` have a border of at most this value, larger `l` at least this value. Before solving a half, open all tunnels that are open for every `l` in it; after it, undo them. Then each level of the recursion adds each tunnel only a few times. The DSU uses union by size without path compression, so the last joins can be undone.

## Writing The Solution

Read the input, call `countRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-closure-tunnel-runs-run]]

The time complexity is O(m log m log n) and the extra space is O(n + m).

Common mistake: checking tunnels one at a time. Two tunnels can be harmless alone and cut the mine together.

**A border that only moves right, plus a structure that can only undo its last step: divide and conquer on the border.**
