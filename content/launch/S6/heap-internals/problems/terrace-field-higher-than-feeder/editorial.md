## Problem

**Find the smallest field number that is higher than its feeder, or print 0.**

```text
Input         Output
6             5
9 7 8 7 8 9
```

Fields 2, 3 and 4 are not higher than their feeders. Field 5 has height 8 and its feeder, field 2, has height 7, so the answer is 5.

## Understand The Problem

- `height` is read as a tree: field `i` hangs under field `i // 2`.
- Only a field and its own feeder are compared, never two neighbours.
- With one field there is nothing to check, so the answer is 0.

> **Note:** When no field breaks the rule, the highest field is field 1. The rule does not put the whole list in sorted order.

## Coming Up With The Solution

### Example 1: a list that is not sorted but is fine

Take heights 9, 4, 8, 3, 2, 7. Field 2 (4) and field 3 (8) are under 9. Fields 4 (3) and 5 (2) are under 4. Field 6 (7) is under 8. No pair is bad, so the answer is 0, although the list goes up and down.

**Why this example?** It shows that comparing neighbours in the list would give a wrong answer.

### Brute force

Visit every field as a feeder, look at fields 2p and 2p + 1, collect all bad ones and take the smallest. It is also O(n), but it keeps an extra list.

### Optimal

Every field except the first has one feeder, `i // 2`. Check the fields in number order. The first field that is strictly higher than its feeder is the smallest bad one, so return it at once.

## Writing The Solution

Read the input, call `firstHighField`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:terrace-field-higher-than-feed-run]]

The time complexity is O(n) and the extra space is O(1) beyond the input.

Common mistake: returning the feeder instead of the field, or using `>=`, which rejects equal heights.

**To check a tree stored in an array, compare each item with its parent once.**
