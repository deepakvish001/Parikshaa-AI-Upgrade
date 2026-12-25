## Problem

**Choose the order of the belts so that the weighted sum of found times is as small as possible.**

```text
Input   Output
3       51
0 3 5
0 1 1
1 1
1 5
```

Junction 2 takes 3 seconds in all and weighs 3. Junction 3 takes 11 seconds and weighs 5. So 2 goes first and the sum is 51.

## Understand The Problem

- `weight` counts cases, so the sum is a total and stays an integer.
- A branch is finished completely before she leaves it.
- The walk back delays every later branch, not the branch itself.

> **Note:** Because a branch is one block, orders in different junctions do not disturb each other.

## Coming Up With The Solution

### Example 1: three branches

Take leaf branches with round trip time and weight (4, 2), (3, 3) and (10, 1). The ratios are 2, 1 and 10. The order is second, first, third, so the busiest quick place comes first and the slow light one last.

**Why this example?** It shows that neither time alone nor weight alone decides.

### Brute force

Trying every order at every junction grows like a factorial. A junction with 40000 belts makes it impossible.

### Optimal

Work from the last junction to the first, since a parent has a smaller number. For a branch keep its weight W, its duration D and its sum inside. Put X before Y and compare: the only difference is that Y waits for T of X or X waits for T of Y, where T is D plus both walks. So X goes first when T(X) × W(Y) is smaller. Sort, then add each branch with the time already spent.

## Writing The Solution

Read the input, call `leastTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:find-the-lost-bag-belt-tree-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: sorting by weight, or using only the walk down in T.

**To order blocks, swap two neighbours and see what each makes the other wait.**
