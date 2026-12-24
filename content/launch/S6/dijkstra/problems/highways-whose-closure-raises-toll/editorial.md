## Problem

**List the highways whose closure raises the cheapest toll from city 1 to city n.**

```text
Input   Output
5 6     1
1 2 2   6
2 4 3
1 3 1
3 4 4
2 3 5
4 5 2
```

There are two cheapest routes of 7, and they share only highway 6. So only its closure matters.

## Understand The Problem

- Only one highway is closed at a time.
- A highway outside every cheapest route never matters.
- If city n is unreachable to begin with, only `0` is printed.

> **Note:** A closure matters exactly when the highway is on every cheapest route.

## Coming Up With The Solution

### Example 1: a shortcut beside two highways

Take highways 1-2 for 1, 2-3 for 1, 1-3 for 2 and 3-4 for 5, with city 4 as the end. The cheapest toll is 7, with or without city 2. The stretches are 0 to 1, 1 to 2 and 0 to 2, which overlap each other, and 2 to 7, which stands alone. Only highway 4 is listed.

**Why this example?** Highway 1 is the only cheapest way into city 2, but trucks can skip city 2 altogether.

### Brute force

Close each highway and search again. With 40000 highways that is 40000 searches.

### Optimal

Let D be the cheapest toll. Run Dijkstra from 1 and from n. A highway from u to v is on a cheapest route when d1[u] + w + dn[v] = D, and then it covers the tolls d1[u] to d1[u] + w. Every cheapest route walks from 0 to D without a gap. So a highway is unavoidable exactly when nobody else covers any part of its stretch. Sort by start, keep the largest end seen, and look at the next start.

## Writing The Solution

Read the input, call `criticalHighways`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:highways-whose-closure-raises-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: listing every highway on a cheapest route, or checking only the two cities at its ends.

**An edge is on all shortest paths when nothing else covers its range of distance.**
