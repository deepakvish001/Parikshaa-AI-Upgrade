## Problem

**Read the requests in order and grant each one that can still be met together with the rules and the earlier grants.**

```text
Input      Output
4 2 4      1001
-1 2
-2 -3
1 -2 3 4
```

Granting `1` forces actor 2 into red and actor 3 into blue. Requests `-2` and `3` clash with that. Actor 4 is in no rule.

## Understand The Problem

- A rule `u v` means: if `u` is false then `v` must be true, and the other way round.
- A refused request leaves no promise behind; only granted ones limit later requests.
- `NO` is about the rules alone, even if no request mentions the guilty actors.

> **Note:** With no rules, only two opposite requests for one actor can clash.

## Coming Up With The Solution

### Example 1: a clash two steps away

Rules: `-1 2`, `-1 -2`. Request `1` forces actor 2 into red by the first rule and into blue by the second. That is a clash, so it is refused and actor 1 is fixed blue. Request `2` then forces nothing and is granted.

**Why this example?** It shows that a wish can be impossible although no rule names two wishes that clash with it directly.

### Brute force

Keep every choice of coats that obeys the rules and filter it request by request. With 3000 actors there are far too many choices. Solving the whole system again for each request costs about 6000 times 18000 steps.

### Optimal

Fix colours one wish at a time and follow the forced ones. If no clash appears, every rule that lost a side has its other side true. The rules still open mention only free actors, so they are a part of the original rules and keeping these colours can never hurt. If a clash appears, undo only this spread and fix the opposite wish, which must then be possible unless the rules are impossible. So an actor causes a failed spread at most once. At the end give each free actor a colour; if both fail, print `NO`.

## Writing The Solution

Read the input, call `grantRequests`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:coat-requests-in-order-of-seni-run]]

The time complexity is O(n · (n + m) + q) and the extra space is O(n + m).

Common mistake: forgetting to undo the colours of a failed spread, or forgetting to check the actors no request mentioned.

**In 2-SAT, a spread with no clash is safe to keep forever.**
