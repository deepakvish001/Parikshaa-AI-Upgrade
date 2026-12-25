## Problem

**How do you put records in an order given by four rules without touching the original list?**

```text
Input          Output
3              meena gopal ravi
ravi 2 40 5    ravi meena gopal
meena 4 30 9
gopal 2 65 8
```

In sample 1 Meena wins on severity. Gopal and Ravi are tied on it, and the age rule puts Gopal, aged 65, ahead of Ravi, aged 40, before arrival is even looked at. The second line shows the list unchanged.

## Understand The Problem

- The rules have a strict order of importance: a later rule matters only on a tie in the earlier ones.
- The age rule has only two groups.
- The second output line checks that the input list survived.

> **Note:** `False` sorts before `True`, so `age < 60` puts seniors first.

## Coming Up With The Solution

### Example 1: mixed directions

Take `(x, 2, 80, 30)` and `(y, 2, 10, 4)`. The keys are `(-2, False, 30, x)` and `(-2, True, 4, y)`. The first parts are equal, the second decides, and `x` goes first although `y` arrived much earlier.

**Why this example?** it shows that the order of the parts of the key is the order of importance.

### Brute force

Keep an answer list and insert each patient at the right place by comparing rule by rule. It is correct but takes up to n times n steps, about 4 times 10^8 for twenty thousand patients, too slow.

### Optimal

Build one tuple per patient: `-severity`, `age < 60`, `arrival`, `name`. Tuples are compared part by part, which is exactly the list of rules. Give this function as `key` to `sorted`, which costs n log n and leaves the input alone.

## Writing The Solution

Read the input, call `triage`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using `reverse=True` for severity; it turns the other three rules around as well.

**One tuple key, one sign flip, and `sorted` for a new list.**
