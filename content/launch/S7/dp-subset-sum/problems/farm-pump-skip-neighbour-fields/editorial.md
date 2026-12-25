## Problem

**Choose fields with no two side by side so that the water used is as large as possible and at most `t`.**

```text
Input       Output
5 15        13
6 9 4 7 3
```

For 6, 9, 4, 7, 3 with a pump of 15, fields 1, 3 and 5 give 13. No allowed choice gives 14 or 15.

## Understand The Problem

- A field is fully watered or not at all.
- Watered fields are never next to each other.
- Using exactly `t` is allowed but not required.

> **Note:** The rule concerns positions, so sorting the fields would break it.

## Coming Up With The Solution

### Example 1: a row of four fields

Take 8, 3, 4, 9 with a pump of 13. After field 1 the totals are 0 and 8. After field 2 they are 0, 3 and 8. After field 3, add 4 to the totals of field 1: 0, 3, 4, 8, 12. After field 4, add 9 to the totals of field 2: 9, 12 and 17 join, and 17 is over. The answer is 12.

**Why this example?** It shows that each step looks two fields back.

### Brute force

Try every allowed set of fields. For 200 fields the number of sets has over 40 digits.

### Optimal

Let the set for `i` hold the totals possible with the first `i` fields. If field `i` is dry, the set for `i - 1` carries on. If it is wet, field `i - 1` is dry, so add `w[i]` to every total in the set for `i - 2`. Join the two. Only the last two sets are needed, and totals above `t` are dropped. The answer is the largest total in the final set.

## Writing The Solution

Read the input, call `mostWater`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:farm-pump-skip-neighbour-field-run]]

The time complexity is O(n · t) (much less with bit operations) and the extra space is O(t).

Common mistake: adding to the set of the previous field, which waters two neighbours.

**A no-neighbour rule means the pick builds on the state two steps back.**
