## Problem

**For each plan `t`, find how many chemists go without a jar when every room gets `t` more jars.**

```text
Input       Output
5 4         7
1 1 2 2     3
3 0 1 0 2   0
0 2 4 5 1   0
0 1 2 6
```

Rooms 1 to 4 form the worst part. They have 11 chemists and 4 jars, and `t` more in each room. That gives 7, then 3, then 0. Room 5 has more jars than chemists, so it is never in the worst part.

## Understand The Problem

- A jar can be used by chemists of its own room and of rooms behind it, never by rooms nearer to the gate.
- Each plan starts from the jars of today.
- The number of chemists can pass 32 bits.

> **Note:** Rooms have `p[i] < i`, but the merging does not follow the room numbers. It follows the averages.

## Coming Up With The Solution

### Example 1: a room that must not join too early

Take room 1 with 3 spare jars and two rooms behind it, short of 9 and 2. The averages are -3, 9 and 2. Room 2 joins room 1: short of 6 in 2 rooms, average 3. That group is finished. Room 3 has average 2, less than 3, so it is a group alone. For `t = 2` the answer is `6 - 4 = 2`, and room 3 adds 0.

**Why this example?** Joining room 3 first would mix it into the gate group and give a wrong answer for `t = 2`.

### Brute force

For one `t`, go from the last room to the first and pass each shortage to the parent. That is right but takes `n` steps for each plan, 2.5 billion in all.

### Optimal

By Hall's condition the answer is the largest shortage `A - k · t` of a connected part with room 1, or 0. The group with the largest average `A / k` is in the worst part whenever its parent is. So merge it into the parent's group, or finish it when the parent is finished. The averages of finished groups only go down, so the worst part for `t` is a prefix of them. Prefix sums and binary search answer each plan.

## Writing The Solution

Read the input, call `withoutJar`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jars-on-the-way-to-the-gate-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: Using the worst part of `t = 0` for all plans.

**When one number changes a whole tree, merge by averages once and answer every value.**
