## Problem

**For every night's offers, find the maximum number of boxes from station 1 to station n.**

```text
Input     Output
4 3 2 3   13
1 2 10    3
3 4 10    20
2 3 3
2 4
1 3
4 6
0 0
100 100
```

On the first night the cheapest cut puts stations 1 and 2 on the farm side and costs 3 + 4 + 6 = 13.

## Understand The Problem

- Own links never change.
- Only up to 6 capacities differ between the nights.
- A cut's cost is its own links plus the offers of the hired links that cross it.

> **Note:** The graph is fixed, and there are 20000 nights.

## Coming Up With The Solution

### Example 1: one hired shortcut

Own links 1-2 (7) and 2-3 (2), one hired link 2-3. A cut after station 1 costs 7 and crosses no hired link. A cut before station 3 costs 2 plus the offer x. So the answer is min(7, 2 + x).

**Why this example?** The whole network has turned into two numbers that are independent of the night.

### Brute force

Try every split of the stations for every night, which is hopeless for 100 stations. Running a flow for each of 20000 nights is also too slow.

### Optimal

The answer is the minimum cut. Sort cuts by the set of hired links they cross. For a set S, make every hired link outside S unlimited and remove those in S, then run one maximum flow. It gives the cheapest fixed cost of a cut that crosses hired links only from S. On a night, the minimum of that value plus the offers of S, over all S, is exact: no term is below the true cut, and the true cut's own set reaches it. That is at most 64 flows in all.

## Writing The Solution

Read the input, call `fishPerNight`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hired-carriers-change-every-ni-run]]

The time complexity is O(2^k · flow + q · 2^k) and the extra space is O(n + m + 2^k).

Common mistake: Looking only at the cuts that use no hired link or all of them. The cheapest cut often crosses exactly some of them.

**When few capacities change, precompute one cut value per subset of them.**
