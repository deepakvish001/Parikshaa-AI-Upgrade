## Problem

**How can a class keep its total within a limit when arrays are passed around?**

```text
Input    Output
2 10 4   yes 5 10
4 5      5 10
1 1 5    5 10
2 1 9    no 5 9
3 2 9    5 5
4 2 7    4 5
```

Changing scene 1 to 5 makes the total 10, exactly the limit. The writes into `plan` and into the returned array are not seen. The second sheet has its own 4 and 5 and refuses 7.

## Understand The Problem

- Operations `2` and `3` try to reach inside the sheet from outside.
- Two sheets come from the same array.
- `private` alone protects the variable, not the array it points to.

> **Note:** the check must use the total without the old minutes.

## Coming Up With The Solution

### Example 1: the open back door

Say a sheet stores the caller's array `plan` = {2, 3} with limit 6, and its total 5. The caller writes `plan[0] = 50`. No method was called, yet the sheet now holds 53 minutes while its stored total still says 5. With `plan.clone()` in the constructor the write lands in a different array.

**Why this example?** it shows that a private field can still be shared.

### Brute force

Keep two lists in the main program and sum one before every change. The output is right, but the rule lives outside the data it protects, and any line may forget it.

### Optimal

Store `minutes.clone()`, and return `scenes.clone()` from `minutes()`. For `int` elements a shallow copy is a full copy. Keep the sum in a field: `change` computes `sum - scenes[i] + m` in `long`, refuses it if it passes the limit, and otherwise stores both. Then no code outside can break the rule.

## Writing The Solution

Make one `CallSheet`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: writing `this.scenes = minutes;` because the field is private.

**Copy mutable things at the door, both coming in and going out.**
