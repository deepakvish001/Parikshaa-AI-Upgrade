## Problem

**Number this month's groups so that old numbers stay with their patients.**

```text
Input
1
{"old": {"shop-1": 1, "camp-1": 1, "shop-2": 2, "shop-3": 3}, "groups": [["shop-3", "camp-9"], ["camp-8"], ["shop-1", "camp-1", "shop-2"]], "next_number": 4}

Output
{"moved": [[2, 1]], "next_number": 5, "numbers": [3, 4, 1]}
```

3 and 1 stay where their records are, the new record gets 4, and number 2 has moved to 1.

## Understand The Problem

- An old number has one heir at most, so no two groups can end with the same number.
- One group can inherit several numbers: two patients turned out to be one.
- `moved` keeps old slips useful: who comes with number 2 is found under 1.

> **Note:** Keep `moved` from all months, and follow it until it ends. A slip from January may have moved twice.

## Coming Up With The Solution

### Example 1: a wrong join is taken apart

Records a, b, c had number 1. This month a and b are one group, c is another. Number 1 goes to the group with two records, and c gets a new number.

**Why this example?** Both groups can say "I hold a record of number 1". Only the count decides who keeps it.

### Brute force

For each old number walk through all groups and count. It is simple, but with 50,000 numbers and 80,000 records it means billions of looks.

### Optimal

Go through the groups once. Count the old numbers inside a group, and for each of them remember the best count and its group; only a larger count replaces it, so the first group wins a tie. Then collect what each group inherits and hand out: smallest, moved, or new.

## Writing The Solution

Read the input, call `carry_numbers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r + p log p) per case and the extra space is O(r).

Common mistake: Letting each group pick its own number. After a split both halves pick the same one, and two patients share a card again.

**Ask where each number goes, not what each group would like.**
