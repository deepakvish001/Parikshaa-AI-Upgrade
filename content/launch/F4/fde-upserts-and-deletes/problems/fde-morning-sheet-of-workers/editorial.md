## Problem

**Bring a sheet into a table so that known workers are changed in place and new ones are added.**

```text
Input
1
{"table": [{"id": 1, "branch": "Pune", "code": "17", "name": "Asha Kale", "phone": "7000010017"}, {"id": 2, "branch": "Pune", "code": "18", "name": "Imran Shaikh", "phone": "7000010018"}], "sheet": [{"branch": "Pune", "code": "17", "name": "Asha Kale", "phone": "7000055555"}, {"branch": "Pune", "code": "18", "name": "Imran Shaikh", "phone": "7000010018"}, {"branch": "Nashik", "code": "4", "name": "Meena More", "phone": "7000020004"}]}

Output
{"counts": {"added": 1, "changed": 1, "same": 1}, "table": [{"branch": "Pune", "code": "17", "id": 1, "name": "Asha Kale", "phone": "7000055555"}, {"branch": "Pune", "code": "18", "id": 2, "name": "Imran Shaikh", "phone": "7000010018"}, {"branch": "Nashik", "code": "4", "id": 3, "name": "Meena More", "phone": "7000020004"}]}
```

Asha's row changes its phone and keeps `id` 1, Imran's row is the same, and Meena becomes row 3.

## Understand The Problem

- The key is a pair: `branch` and `code`.
- Our `id` is never taken from the sheet and never changes.
- Every sheet row is counted exactly once.

> **Note:** A database does this with a unique index on the pair and one "insert, or update on conflict" statement. Without that index, two imports at the same time could still add a worker twice.

## Coming Up With The Solution

### Example 1: two offices with the same number

The table holds Pune 17 with `id` 5. The sheet says Nashik 17. The pair is new, so a row with `id` 6 is added. The next line says Nashik 17 again with another phone. Now the pair is known, and only the phone changes.

**Why this example?** It shows both traps in two lines: a shared number, and a worker who is new and then known.

### Brute force

For each sheet row, walk through the table. With 60 rows that is nothing, but with 40,000 workers and a sheet as long it is over a billion comparisons every morning.

### Optimal

Build a dict from the pair to the row once. Look up each sheet row, then add, change or leave it. A new row goes into the table and into the dict, and the largest `id` grows by 1.

## Writing The Solution

Read the input, call `apply_sheet`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r + s) per case and the extra space is O(r + s).

Common mistake: Deleting the old row and inserting a new one. The names look right, but the `id` is new, and every shift that pointed to the old one is lost.

**Find by their key, keep our id.**
