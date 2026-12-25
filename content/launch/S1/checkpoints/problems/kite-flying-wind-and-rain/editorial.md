## Problem

**Decide whether the wind and the weather allow kite flying.**

```text
Input        Output
15 10 25 0   YES
```

The wind is 15, which is not below 10 and not above 25. The rain value is 0. All three checks pass, so the answer is `YES`.

## Understand The Problem

- `w` is the wind speed now.
- `low` and `high` are the smallest and largest good speeds, both allowed.
- `rain` is only `0` or `1`.

> **Note:** Both ends of the range count as good.

## Coming Up With The Solution

### Example 1: a windy evening

Take `w = 30`, `low = 12`, `high = 30` and `rain = 0`. Is 30 at least 12? Yes. Is 30 at most 30? Yes, because equal is allowed. Is it dry? Yes. So the answer is `YES`. If the wind were 31, the second check would fail and the answer would be `NO`.

**Why this example?** The wind sits exactly on the upper limit, where a wrong sign changes the answer.

### Brute force

Walk through every good speed from `low` to `high` and look for `w`. It is correct but it does many steps for a question that two comparisons answer.

### Optimal

There are three separate facts to check: the wind is at least `low`, the wind is at most `high`, and it is not raining. The kite flies only if all of them are true, so join them with AND. If even one is false, print `NO`.

## Writing The Solution

Read the input, call `canFly`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kite-flying-wind-and-rain-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: using `>` and `<` instead of `>=` and `<=`. Then a wind that equals a limit is refused. Another slip is to join the checks with OR, which says yes too often.

**When every rule must hold, join the rules with AND.**
