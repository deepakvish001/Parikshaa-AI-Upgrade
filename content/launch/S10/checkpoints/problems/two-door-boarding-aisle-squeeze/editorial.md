## Problem

**Count the pairs of a front and a rear passenger who are at the same place at the same instant.**

```text
Input   Output
4 5     2
F 0 4
B 0 2
F 3 5
B 5 1
```

Only two of the four possible pairs have a meeting position that lies between the rear row and the front row.

## Understand The Problem

- A front passenger is in the aisle from second `t` to `t + a`.
- A rear passenger walks from position `N + 1` down to row `b`.
- Meetings between two rows and at the last instant count.

> **Note:** Passengers from the same door never count, even if one walks just behind another.

## Coming Up With The Solution

### Example 1: an aisle with 3 rows

Take `N = 3`, a front passenger with time 0 and row 3, and a rear passenger with time 2 and row 1. The meeting position is `(4 + 2) / 2 = 3`. It is inside 1 to 3, so they meet, exactly when the front passenger sits.

**Why this example?** It shows that the end of a walk still counts.

### Brute force

Try every front and rear pair. With 25000 on each side that is 625 million pairs, too slow.

### Optimal

Forget the seats for a moment: the two would meet at `x = (N + 1 + t2 - t1) / 2`. The pair counts exactly when `b ≤ x ≤ a`. This is the same as `t1 ≤ t2 - 2b + N + 1` and `t1 + 2a ≥ t2 + N + 1`. The left sides belong to the front passenger and the right sides to the rear one. Sort front passengers by `t1` and rear passengers by their first bound. Add `t1 + 2a` of every allowed front passenger to a Fenwick tree and count those that are large enough.

## Writing The Solution

Read the input, call `aislePairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-door-boarding-aisle-squeez-run]]

The time complexity is O(m log m + m log(N + T)) and the extra space is O(N + T).

Common mistake: checking only `x ≤ a` and forgetting that the rear passenger may already be seated.

**Solve for the meeting point first, then separate the two passengers in each inequality.**
