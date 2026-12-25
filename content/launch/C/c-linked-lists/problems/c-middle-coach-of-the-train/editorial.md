## Problem

**Which node of a list is the middle one, when an even length is settled by the people in the two middle coaches?**

```text
Input   Output
2       3 2 12 70
3       1 1 9 0
11 40
12 70
13 20
1
9 0
```

The first train has three coaches, so place 2 is chosen. The second train has one coach, so it is chosen.

## Understand The Problem

- A list has no index, so you reach a place only by following `next`.
- You return a pointer to a node of the list, not a copy of it.

> **Note:** move to the second middle only when it has strictly more people.

## Coming Up With The Solution

### Example 1: an even train

Take six coaches holding 4, 8, 2, 6, 1 and 3 people. The count is 6, so the first middle place is `(6 + 1) / 2 = 3`. Walking two links from the head reaches the coach with 2 people. Its `next` holds 6, which is more, so that coach, at place 4, is chosen.

**Why this example?** here the second middle wins, which a fixed choice of the first would miss.

### Brute force

Store every node pointer in an array, then pick by index. It works, but it needs an array as long as the train.

### Optimal

Walk once to count the coaches. If the count is zero, return `NULL`. Otherwise walk again to place `(n + 1) / 2`: that is the only middle for odd `n` and the front one for even `n`. In the even case there is always a `next`, so compare the two and step forward if the back one has more people. Each walk touches every coach at most once.

## Writing The Solution

Read the input, call `pantry_coach`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: reading `p->next->people` for an odd train, where the last coach may have no `next`.

**A list gives no index, so count first and then walk to the place you want.**
