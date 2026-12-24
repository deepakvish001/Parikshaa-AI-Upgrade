## Problem

**Free at least `S` MB by choosing keep, clear or delete for every app, with the least loss.**

```text
Input      Output
4 6        6
2 1 5 10
1 5 3 4
3 4 4 6
1 1 2 9
```

Clearing the caches of apps 1, 3 and 4 frees exactly 6 MB and loses 6 points, the least possible.

## Understand The Problem

- Every app gets exactly one of the three choices.
- Freeing more than `S` is allowed and costs nothing extra.
- If all apps deleted still free less than `S`, print `-1`.

> **Note:** `-1` is printed only when the space cannot be reached.

## Coming Up With The Solution

### Example 1: two apps and a small target

Take target 5. App A can clear 2 MB for 1 point or delete 6 MB for 10. App B can clear 3 MB for 2 points or delete 4 MB for 8. Deleting A alone costs 10. Clearing both frees 2 + 3 = 5 MB for only 3 points. So the answer is 3, although no single choice reaches the target cheaply.

**Why this example?** It shows that two small actions can beat one large one, so a simple greedy choice is risky.

### Brute force

Try all three choices for every app. With 100 apps that is 3^100 cases, impossible.

### Optimal

After some apps, only the freed amount matters for the future, not which apps gave it. Keep `best[x]`, the smallest loss to free `x` MB, with every amount above `S` stored as `S`. Start with `best[0] = 0`. For each app, visit `x` from `S` down to 0 and push its value to `x + c` and `x + s`. Going downwards means a value you just wrote is not used again for the same app, so clear and delete never stack. The answer is `best[S]`.

## Writing The Solution

Read the input, call `leastLoss`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:free-phone-space-least-loss-run]]

The time complexity is O(n · S) and the extra space is O(S).

Common mistake: treating clear and delete as two separate items, which lets one app free both amounts.

**One choice per group: one table, one pass per group, high to low, capped at the target.**
