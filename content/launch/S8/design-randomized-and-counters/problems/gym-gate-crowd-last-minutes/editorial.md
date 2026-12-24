## Problem

**Build a gate that reports how many persons entered in the last `window` seconds.**

```text
Input    Output
10 6     5
E 1 3    2
E 4 2    5
R 10
R 11
E 14 5
R 14
```

The window is 10. The groups of seconds 1 and 4 give 5 at second 10. At second 11 the first group is outside, so 2. At second 14 only the group of 5 is inside.

## Understand The Problem

- A group counts only while `t - window < s ≤ t`.
- Times never go down, so an old group never comes back.
- The sum can reach 5·10^10, which does not fit in 32 bits.

> **Note:** Only `recent` prints something. `enter` just records.

## Coming Up With The Solution

### Example 1: a window of 4 seconds

2 persons enter at second 1 and 6 persons at second 3. At second 4 the answer is 8. At second 5 the group of second 1 is exactly 4 seconds old, so it leaves and the answer is 6. At second 7 the answer is 0.

**Why this example?** It shows a group leaving exactly at the edge and then an empty gate.

### Brute force

Keep all groups and add the ones inside the window at every question. With 25000 groups and 25000 questions this is about 600 million checks.

### Optimal

The group that came first is always the first to become too old. So keep the groups in a queue and keep their total. When a group enters, push it and add it. When asked, look at the front: while it is too old, remove it and subtract it. What is left is exactly the answer. A group is pushed once and removed once, so all calls together cost O(q).

## Writing The Solution

Make one `GymGate`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:gym-gate-crowd-last-minutes-run]]

The time complexity is O(1) amortised per call and the extra space is O(q).

Common mistake: keeping the total in a 32-bit integer, or using `<` in place of `<=` so the group at the edge stays.

**When time only moves forward, the oldest leaves first: a queue and a running sum are enough.**
