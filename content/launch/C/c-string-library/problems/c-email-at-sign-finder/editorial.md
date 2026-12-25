## Problem

**Decide whether an address is good, and if so where its `@` and its last `.` are.**

```text
Input            Output
3                ravi office in
ravi@office.in   NO
ravi.office.in   meena mess com
meena@mess.com
```

`ravi@office.in` has one `@` at index 4 and the last dot after `office`. The second address has no `@`, so it prints `NO`.

## Understand The Problem

- Both functions return a pointer into the string, or `NULL` when the character is missing.
- A dot before the `@` does not count.

> **Note:** check for `NULL` before you use the pointer.

## Coming Up With The Solution

### Example 1: a domain with two dots

Take `om@lab.co.in`. `strchr` and `strrchr` for `@` both point at index 2, so there is one `@`, and two characters stand before it. `strrchr` for `.` points at index 9. The domain between them is `lab.co` and the ending is `in`, both non-empty, so the function stores 2 and 9 and returns 1.

**Why this example?** the first dot and the last dot are different here, and only the last one gives the right ending.

### Brute force

Loop over the characters, count the `@` marks and remember the position of the last dot. It works, but it is more code and more places for an off-by-one.

### Optimal

Find the `@` with `strchr`. Return 0 if it is missing, is the first character, or differs from what `strrchr` finds. Then search for the last dot starting at the `@`, with `strrchr(a, '.')`, so dots in the user part are never seen. Reject a dot that sits right after the `@` or at the very end. An index is the pointer minus `s`.

## Writing The Solution

Read the input, call `split_address`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(t * 60) and the extra space is O(1).

Common mistake: using `strchr` for the dot, which cuts `lab.co.in` after `lab`.

**First place is `strchr`, last place is `strrchr`, and both may give `NULL`.**
