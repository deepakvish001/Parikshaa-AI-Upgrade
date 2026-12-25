## Problem

**After every slip, give the most commission the lots seen so far can earn.**

```text
Input   Output
5       30
2 30    80
1 50    120
2 70    120
1 20    130
3 10
```

Slots 1 and 2 can hold only two of the lots paying 30, 50 and 70, so 50 and 70 stay. The lot paying 10 later gets slot 3.

## Understand The Problem

- A set of lots fits when, for every `T`, at most `T` of them have `d ≤ T`.
- A dropped lot never comes back: more slips only make it harder to pick.
- A `d` above `n` is the same as `n`.

> **Note:** One slip changes the best set by at most one lot in and one lot out.

## Coming Up With The Solution

### Example 1: a cheap lot with a late slot

Take slips (3, 1), (1, 50), (1, 60). After two, both fit and the total is 51. The third overfills slot 1, so the cheapest lot with `d ≤ 1` goes, which is the 50. The total is 61, not 110.

**Why this example?** The cheapest lot of all pays 1, and dropping it would not help slot 1.

### Brute force

After each slip try every subset. This is hopeless beyond twenty slips, and even the usual greedy from nothing after each slip is quadratic.

### Optimal

Keep `slack[T] = T` minus the picked lots with `d ≤ T`. A new lot lowers slack for all `T ≥ d`. If it turns negative, the first such `T` marks a block that holds one lot too many; drop the cheapest picked lot with `d ≤ T` and raise the slack again. A segment tree holds the slack, and another over the lots sorted by `d` finds the cheapest in a prefix.

## Writing The Solution

Read the input, call `bestAfterEach`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:best-commission-after-every-sl-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: dropping the cheapest lot of the whole set. It may lie outside the overfull slots.

**When one item breaks a full set, remove the cheapest item of the part that is too full.**
