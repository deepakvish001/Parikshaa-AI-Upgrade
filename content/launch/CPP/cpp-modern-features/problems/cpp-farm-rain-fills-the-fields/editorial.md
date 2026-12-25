## Problem

**How do you change every field in place while using short names for its members?**

```text
Input       Output
2 2         1 1
rice 3 10   0 0
okra 0 4    rice 0
5 -20       okra 0
```

Day 1 adds 5: rice has room and reaches 8, okra stops at 4 and 1 spills, so it is the one full field. Day 2 takes 20 away and both stop at 0.

## Understand The Problem

- A positive day can spill, a negative day can hit the floor at `0`.
- The new water stays for the next day, so the fields in the vector must change.

> **Note:** spill counts only the water above the limit, never a shortage.

## Coming Up With The Solution

### Example 1: one hot day after one wet day

Take one field with water 2 and limit 6. Rain 7 gives 9, so 3 spills and the field keeps 6 and is full. Then rain -10 gives -4, which is lifted to 0. Nothing spills on the second day.

**Why this example?** it hits both ends, the limit and the floor, one after the other.

### Brute force

Loop with an index and write `fields[i].water` and `fields[i].limit` everywhere. It does the same `n` times `q` steps, a million at most, but the long names hide small mistakes.

### Optimal

`for (auto& [name, water, limit] : fields)` gives one name to each member of the current `Field`. With `&` these names refer to the real object, so writing `water` changes the vector. Add the rain, move anything above `limit` into the spill total, lift a negative value to `0`, and count the field if it is now full. Return both totals as a pair; `main` opens it again with `auto [full, spilled]`.

## Writing The Solution

Read the input, call `rainDay`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * q) and the extra space is O(1).

Common mistake: writing `auto [name, water, limit]` without `&`: every day then starts from the morning water again.

**Bindings are only as real as the thing they were bound to: add `&` when you want to write.**
