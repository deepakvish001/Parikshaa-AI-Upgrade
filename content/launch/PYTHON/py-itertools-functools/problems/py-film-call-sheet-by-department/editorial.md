## Problem

**How do you turn scattered sign-ins into one sorted row for each department?**

```text
Input         Output
4             cam 2 om zoya
light ravi    light 2 meena ravi
cam om
light meena
cam zoya
```

The four entries sorted are `(cam, om)`, `(cam, zoya)`, `(light, meena)`, `(light, ravi)`. The first two form the `cam` row and the last two form the `light` row.

## Understand The Problem

- Rows are ordered by department, and names are ordered inside a row.
- A repeated name is a real second person, so nothing may be thrown away.

> **Note:** comparing tuples compares the first field and then the second.

## Coming Up With The Solution

### Example 1: a department split in two places

Take `art z`, `set k`, `art b`. Without sorting, `groupby` sees three blocks: `art`, `set`, `art`, and `art` gets two rows. After sorting the pairs are `art b`, `art z`, `set k`. Now `groupby` sees two blocks and prints `art 2 b z` and `set 1 k`.

**Why this example?** the two `art` entries are apart in the input, which is exactly where `groupby` alone goes wrong.

### Brute force

Collect the department names, and for each one scan all entries and sort the names found. With `d` departments this reads the list `d` times, which is slow when almost every entry has its own department.

### Optimal

One call to `sorted(entries)` orders by department and then by name, so both orders in the answer are done at once. `groupby` with the first field as the key then yields each department exactly once, with an iterator over its pairs. Turn that iterator into a list of names right away, because it is used up when the loop moves to the next group. Then join the department, the length and the names.

## Writing The Solution

Read the input, call `call_sheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: calling `groupby` on unsorted data; it does not collect equal keys from the whole list, it only cuts the list where the key changes.

**Sort by the key, then group by the same key.**
