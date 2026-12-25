## Problem

**For each proposal, count the old roads that stay compulsory between a and b once a tunnel joins x and y.**

```text
Input     Output
6 6 3     1
1 2       2
2 3       1
3 1
3 4
4 5
5 6
1 6 4 6
2 5 1 3
1 6 2 5
```

The triangle 1-2-3 has two ways round. The line from 3 to 6 is made of bridges, and each tunnel removes the bridges that lie between its own ends.

## Understand The Problem

- A road that must be driven both ways is a bridge between `a` and `b`: if a road is not, two routes can avoid sharing it.
- The tunnel is only a proposal, so every line of the input is answered on the old map.
- The new tunnel never counts in the answer.

> **Note:** When every compulsory road is counted on its own, two routes can be chosen that share exactly these roads and no other.

## Coming Up With The Solution

### Example 1: a tunnel that sticks out to the side

Take the line 1-2-3-4 with a side road 3-5, and the trip from 1 to 4. A tunnel from 2 to 5 makes a loop over 2-3 and 3-5. Only 2-3 is on the trip, so the answer is 3 - 1 = 2.

**Why this example?** Part of the tunnel's path leaves the trip, so only the shared part must be subtracted.

### Brute force

For every proposal, close each road and search again. With 15000 proposals this is hopeless, and even one search per proposal is too slow.

### Optimal

Find the bridges once with low-link values. Give a search-tree road length 1 if it is a bridge and 0 if not. The distance between two villages is then the number of bridges between them. A tunnel closes a loop with the path from `x` to `y`, so those bridges stop being bridges. The answer is the distance from `a` to `b` minus the part that the two paths share. In a tree, that shared length is half of `d(a,b) + d(x,y)` minus the smaller of `d(a,x) + d(b,y)` and `d(a,y) + d(b,x)`, or 0 if this is negative. Each distance needs one lowest common ancestor, found with heavy paths or jumping tables.

## Writing The Solution

Read the input, call `doubledRoads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:roads-driven-twice-after-one-n-run]]

The time complexity is O((n + m) + q log n) and the extra space is O(n + m).

Common mistake: subtracting the whole tunnel path, or trying only one way of pairing the ends.

**The overlap of two tree paths is a formula of distances.**
