## Problem

**Deliver as many parcels as possible, and then keep as much stamina as possible.**

```text
Input    Output
3 10 6   2 7
5 2
4 9
8 1
```

Village 2 gives a big meal, and part of it is lost at the limit of 10. After it, village 1 leaves 7 and village 3 leaves 3. No order serves all three.

## Understand The Problem

- `need[i]` is both the stamina needed to start and the stamina used.
- `food[i]` is added after the trip, and the total is cut down to `cap`.
- Stopping early is allowed, so the answer can be `0` parcels.

> **Note:** There are at most 18 villages. That is small enough to remember something for every set of them.

## Coming Up With The Solution

### Example 1: a meal that must wait

Let `cap` be 10 and `start` 10. Village A needs 8 and gives nothing. Village B needs 1 and gives 9. If B comes first, the meal is cut at 10, then A leaves 2. If A comes first, stamina is 2, then B gives 10.

**Why this example?** Both orders serve the same set, yet one leaves 2 and the other 10. The order matters because of the limit.

### Brute force

Try every order of the villages. With 18 villages there are about 6 · 10^15 orders, far too many.

### Optimal

Look at a set of served villages. Different orders leave different stamina. A porter with more stamina can do everything that a porter with less can do, and he never ends lower. So only the largest stamina of each set matters. Let `best[mask]` be that value. Start with `best[0] = start`. From each reached set, try every unserved village with `need[i] ≤ best[mask]`, and update the larger set with `min(cap, best[mask] - need[i] + food[i])`. The answer is the reached set with most villages, and among those the largest value.

## Writing The Solution

Read the input, call `bestRound`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:porter-stamina-tops-out-delive-run]]

The time complexity is O(n · 2^n) and the extra space is O(2^n).

Common mistake: serving every village that gives back more than it takes first. The limit throws that extra food away.

**If more is never worse, keep just the maximum for each set.**
