## Problem

**For each request, find the pole just before the first too weak line on the route from u to v.**

```text
Input       Output
6 3         6
1 2 3 1 5   3
9 4 8 7 3   5
4 6 3
4 6 5
1 6 5
```

The first request carries 3 units. The weakest line on the route is rated 3, so the load reaches pole 6.

## Understand The Problem

- `rating[i]` belongs to the line between pole `i` and pole `parent[i]`.
- The load stops only when the rating is strictly less than `w`.
- The order matters: the route from `u` to `v` is a climb and then a descent.

> **Note:** The same route walked the other way can stop at a different pole.

## Coming Up With The Solution

### Example 1: two weak lines below the top

Take the chain 1, 2, 3, 4, 5 with line ratings 9, 2, 9, 2 and a load of 3 from pole 1 to pole 5. Going down, the line between 2 and 3 is met first, so the load stops at pole 2. Climbing from pole 5 you would see the other weak line first.

**Why this example?** It shows why the search on the descending side must look for the highest weak line.

### Brute force

List the route and walk it line by line. With 40000 poles and 20000 requests this is about 800 million steps.

### Optimal

Keep for each pole the minimum rating of the 2^k lines above it. From u, jump while the jump stays below the meeting pole and its minimum is at least w. If you stop early, that is the answer. Otherwise check the whole part above v. If it has a weak line, move up from v by a 2^k jump only when the part above the new pole still has a weak line. You end at the lower pole of the highest weak line, and the answer is its parent.

## Writing The Solution

Read the input, call `stopPole`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:load-stops-before-weak-line-run]]

The time complexity is O((n + q · log n) log n) and the extra space is O(n log n).

Common mistake: finding the first weak line by climbing from v, which gives the last one the load would meet.

**On the downward half of a path, "first" means "highest".**
