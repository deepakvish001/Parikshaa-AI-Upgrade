## Problem

**How can one function answer every query, nicknames included, and name the reason when it cannot?**

```text
Input        Output
2 2 1 3      7
north 4      fallow
pond 0       missing
north 30
pond 12
tank north
tank
pond
west
```

`tank` is not a key, but `sacks["tank"]` still finds `north`, giving 30 // 4 = 7. Dividing `pond` raises `ZeroDivisionError`. `west` raises `KeyError`.

## Understand The Problem

- A nickname works with square brackets only, not with `in` or `get`.
- 0 sacks is a real count, and its answer is 0 unless the field has 0 acres.

> **Note:** the order of the three words matters when two problems happen together.

## Coming Up With The Solution

### Example 1: a field not yet counted

Take a field `east` with `None` sacks and 2 acres. The lookup of the sacks works and gives `None`, the lookup of the acres gives 2. Then `None // 2` raises `TypeError`, and its clause returns `pending`.

**Why this example?** it shows that a value can exist and still not be usable.

### Brute force

Translate the nickname yourself, then test `in` for both dictionaries, then `None`, then 0. It works only if you know the nickname table, and the function is not given that table.

### Optimal

Ask forgiveness instead of permission. Read `sacks[name]` and `acres[name]`, then divide, all inside one `try`. A missing name raises `KeyError`, `None` in the division raises `TypeError`, and 0 acres raises `ZeroDivisionError`. Both lookups come before the division, so `missing` wins over the other two, and `None // 0` fails with `TypeError`, so `pending` wins over `fallow`.

## Writing The Solution

Read the input, call `field_yield`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: checking `name in sacks` first, which calls every nickname missing.

**Try the real operation and catch each error by its name.**
