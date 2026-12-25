## Problem

**Print every order of the chores that keeps all the rules, smallest first.**

```text
Input   Output
3 1     1 2 3
1 3     1 3 2
        2 1 3
```

The only rule keeps chore 1 ahead of chore 3. Chore 2 can go anywhere, so it takes each of the three places.

## Understand The Problem

- A rule `a b` puts `a` earlier, not necessarily just before.
- The orders are compared number by number, so 2 comes before 10.
- A circle in the rules means `NONE`.

> **Note:** The number of valid orders is small, but the number of permutations of 15 chores is huge. Build only orders that can work.

## Coming Up With The Solution

### Example 1: two rules on four chores

Take chores 1 to 4 with rules 1 before 4 and 3 before 4. Chore 4 needs both, so it is last. The first three are free in any order, giving six lines from `1 2 3 4` to `3 2 1 4`.

**Why this example?** A chore with two earlier chores shows that it becomes free only when the last of them is done.

### Brute force

Try every permutation and check each rule. For 15 chores that is over a million million permutations, far beyond the time limit.

### Optimal

A chore is free when every chore that must be before it is already used. First take free chores again and again; if some chores are never taken, there is a circle and the answer is `NONE`. Otherwise, extend the order with each free chore, from the smallest number upwards, search on, then remove it. Without a circle every partial order can be finished, so no work is wasted, and trying small numbers first gives dictionary order.

## Writing The Solution

Read the input, call `allOrders`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mess-chores-every-orde-run]]

The time complexity is O(n² + n · K) and the extra space is O(n).

Common mistake: keeping only one earlier chore for each chore, or skipping the circle check.

**Choose a free task, go deeper, undo, and try the next.**
