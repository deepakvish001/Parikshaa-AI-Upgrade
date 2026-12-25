## Problem

**Split a record into entries and every entry into fields, then count, add and find the largest.**

```text
Input        Output
2            1 0 200 rice
rice,5,40    0 1 0 -
dal 2 90 4
```

`rice,5,40` has three fields and gives 5 times 40. `dal 2 90 4` has four fields, so it only adds to the bad count.

## Understand The Problem

- Two levels of separators: `;` outside, comma and space inside.
- A piece with no field is not an entry at all.

> **Note:** the total can pass the range of `int`, so it is a `long long`.

## Coming Up With The Solution

### Example 1: two entries and an empty piece

Take `tea 3 10;,;gur,2`. `strchr` finds the first `;` and writes `\0` there. `strtok` on `tea 3 10` gives three fields, amount 30. The next piece is `,`: no field, so it is ignored. The last piece `gur,2` has two fields and is bad. The answer is `1 1 30 tea`.

**Why this example?** it shows that the outer cut and the inner split never disturb each other.

### Brute force

Read the record character by character, collecting one field at a time. It is linear and correct, but you manage every boundary yourself.

### Optimal

Keep a pointer to the start of the current entry. Find the next `;` with `strchr`, replace it by `\0`, and let `strtok` split just that piece with the separators comma and space. Count the fields, keep the first three, and move the pointer past the old `;`. Every character is looked at a fixed number of times.

## Writing The Solution

Read the input, call `read_record`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(1).

Common mistake: using `strtok` for both levels. After the inner loop, `strtok(NULL, ";")` continues in the finished entry and finds nothing, so only one entry is read. Also, never call `strlen` in a loop condition on a long record.

**One `strtok` walk at a time; cut the outer level another way.**
