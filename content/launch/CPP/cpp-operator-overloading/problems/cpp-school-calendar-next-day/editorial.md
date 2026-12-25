## Problem

**How do you write `++` before and after your own type?**

```text
Input       Output
2           14/8/2024 15/8/2024 17/8/2024
14 8 2024   30/4/2025 1/5/2025 3/5/2025
30 4 2025
```

For 14 August, `old` is 14, `d` becomes 15, and two more steps make it 17.

## Understand The Problem

- `++(++d)` moves two days, because the inner call hands back `d` itself.
- The dummy `int` only marks the postfix form; its value is never used.

> **Note:** 1900 and 2100 are not leap years, 2000 is.

## Coming Up With The Solution

### Example 1: the last days of a year

Take 31 December 2030. `old = d++` keeps 31/12/2030 in a copy and moves `d`: the day passes 31, so it becomes 1, the month passes 12, so it becomes 1 and the year 2031. Then `++(++d)` gives 3/1/2031.

**Why this example?** all three carries happen in one step, and the two results of `d++` are clearly different.

### Brute force

Count the days since 1 January 1900, add one and convert back. It is correct and much longer than one step of carrying.

### Optimal

Write the move once, in the prefix form: add a day, carry into month and year, return `d` by reference. The postfix form copies the date, calls the prefix form and returns the copy by value. It cannot return a reference, because the copy dies when the function ends.

## Writing The Solution

Make one `Date`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(1).

Common mistake: returning the changed date from the postfix form; then `old` and `d` print the same.

**Prefix changes and returns itself; postfix remembers, changes, and returns the memory.**
