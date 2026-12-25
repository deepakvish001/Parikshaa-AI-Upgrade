## Problem

**Find the longest run of slots that each have at least `need` volunteers.**

```text
Input   Output
7 3 3   3
1 4 2
3 6 1
2 3 2
```

After adding the three teams, the slots hold 2, 4, 5, 3, 1, 1 and 0 volunteers. The slots with 3 or more are 2, 3 and 4.

## Understand The Problem

- A team covers both its first and its last slot.
- Only unbroken runs count.
- With no safe slot the answer is 0.

> **Note:** All teams are known before any question, so the counts can be built once at the end.

## Coming Up With The Solution

### Example 1: two runs with a gap

Take `n` = 6, `need` = 2 and teams (1, 2, 2) and (4, 6, 3). The changes are +2 at slot 1, -2 at slot 3, +3 at slot 4 and -3 at slot 7. The running sums are 2, 2, 0, 3, 3, 3. The runs have lengths 2 and 3, so the answer is 3.

**Why this example?** The longer run comes after a gap, so the run length must reset and start again.

### Brute force

For each team add `v` to every slot from `l` to `r`. With long teams that is about `4 · 10^9` additions.

### Optimal

Store only what changes: `+v` at slot `l` and `-v` at slot `r + 1`. The running sum of these changes at a slot is exactly the number of volunteers there. During the same walk, make the run one longer on a safe slot and set it to 0 otherwise. Keep the largest run seen. The total can reach `4 · 10^8`, which fits, but 64-bit is a safe habit.

## Writing The Solution

Read the input, call `longestCovered`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:school-fair-volunteer-cover-ru-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: putting `-v` at slot `r`, which removes the team one slot early.

**Range additions first, one running sum later.**
