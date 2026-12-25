## Problem

**After each change, find the fewest seats that must stay empty.**

```text
Input    Output
3 3 3    0
3 1 1    1
2 2 2    2
1 2 1
2 1 1
1 1 -1
```

After the first change the limits are 3, 2, 1 for three committees of 2 seats, and all 6 seats fill. A third seat in committee 1 makes 7 seats for 6 limits.

## Understand The Problem

- This is a flow from members to committees where every pair can carry at most one seat.
- The change to a limit or to a committee is always exactly one.
- The answer is asked after every change.

> **Note:** A minimum cut chooses a set of committees; by symmetry the best set is some number of the largest ones.

## Coming Up With The Solution

### Example 1: one large committee

Take limits 2, 0 and committees of 2 and 0 seats. For the single largest committee, member 1 gives at most 1 seat and member 2 none. So the shortfall is 1, although the totals are equal.

**Why this example?** It shows why totals are not enough and where the term `min(a[i], t)` comes from.

### Brute force

Fill the committees from the largest, using the members with the most room. One filling costs about `m` sorts of the members, far too slow after each change.

### Optimal

The empty seats are the largest of 0 and, over `t`, the seats of the `t` largest committees minus the sum of `min(a[i], t)`. Keep these values in a max segment tree. Raising `a[i]` from `x` lowers all values from `t = x + 1`. Raising a committee of size `v` is done on the first committee of that size in sorted order, which raises all values from there; lowering uses the last one. A count of committees with at least `v` seats gives that place at once.

## Writing The Solution

Read the input, call `emptySeats`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:committee-seats-left-empty-dai-run]]

The time complexity is O(n + m + q log m) and the extra space is O(n + m).

Common mistake: changing the seat at the committee's own place in the list instead of the first or last of its equal group, which breaks the sorted order.

**A cut condition that is a maximum over prefixes can often be kept alive with suffix additions.**
