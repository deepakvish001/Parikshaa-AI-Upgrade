## Problem

**Count the routes from camp 1 to camp n, modulo 1000000007.**

```text
Input   Output
4 5     3
1 2
2 3
1 3
3 4
2 4
```

Camp 2 is reached in 1 way. Camp 3 is reached from 1 and from 2, so 2 ways. Camp 4 is reached from 3 (2 ways) and from 2 (1 way), so 3 ways.

## Understand The Problem

- `a[i]` to `b[i]` is one trail, and it can only be walked upwards.
- Parallel trails are different, so each one adds its own routes.
- A camp that nobody can reach has 0 ways.

> **Note:** Because `a < b` on every trail, camp numbers already give an order in which every count is ready before it is used.

## Coming Up With The Solution

### Example 1: a diamond with a shortcut

Take camps 1 to 4 with trails 1-2, 1-3, 2-4, 3-4 and 1-4. Camps 2 and 3 get 1 way each. Camp 4 collects 1 from camp 2, 1 from camp 3 and 1 from the direct trail, so 3 ways.

**Why this example?** Three trails end at the same camp, so it shows that counts from different last trails are added, never replaced.

### Brute force

Follow each route from camp 1 and count the ones that stand on camp n. With parallel trails in a long line the routes double at every camp, so even 50 camps are far too many.

### Optimal

Group the routes by their last trail. The routes whose last trail is `u` to `v` are exactly as many as the routes to `u`. So `ways[v]` is the sum of `ways[u]` over incoming trails. Start with `ways[1] = 1`, visit `u` from 1 to n, and add `ways[u]` to every `v` it points to. Take the remainder after each addition so the numbers stay small.

## Writing The Solution

Read the input, call `countRoutes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:trek-one-way-trail-route-count-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: updating the counts in the order the trails are listed. A camp may then pass on a count that is still missing some routes.

**Count paths by adding over the last step, in an order where every earlier node is finished.**
