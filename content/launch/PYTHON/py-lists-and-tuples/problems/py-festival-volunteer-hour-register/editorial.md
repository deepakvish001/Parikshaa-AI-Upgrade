## Problem

**How do you make a corrected copy of a list of records without touching the original?**

```text
Input         Output
3 2           6 12 2
ravi food 4   12 12 0
asha gate 2   ravi food 7
john food 0   asha gate 2
food 3        john food 3
stage 5
```

In sample 1 the `food` records go from 4 and 0 to 7 and 3, so the total rises from 6 to 12 and two records differ.

## Understand The Problem

- A record is a tuple, so its hours cannot be assigned to.
- The old total must be the same as before the call.

> **Note:** a team can have no member, one or many.

## Coming Up With The Solution

### Example 1: two volunteers with one name

Records `("om", "gate", 1)` and `("om", "food", 1)`, correction `gate 4`. Unpack the first: its team matches, so append `("om", "gate", 5)`. Unpack the second: it does not match, so append it unchanged. The old list still shows 1 and 1.

**Why this example?** the team decides, not the name, and the original stays.

### Brute force

Copy the list with `list(register)` and write new tuples into the matching places of the copy. It is correct, because the copy is a different list and the tuples themselves never change.

### Optimal

Walk over the records once. `name, group, hours = record` gives the three parts readable names. When the team matches, append a new tuple with the larger number of hours; otherwise append the old record, which is safe to share between both lists because nobody can change a tuple. Return the new list.

## Writing The Solution

Read the input, call `add_hours`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * n) and the extra space is O(n).

Common mistake: writing `register[i] = ...`. The tuple is replaced inside the caller's list, so the old page is gone.

**Tuples stay as they are; to correct one, make another.**
