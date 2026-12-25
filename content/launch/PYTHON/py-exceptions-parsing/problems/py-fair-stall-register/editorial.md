## Problem

**Which rows of a hand-typed register are good, and why is each other row refused?**

```text
Input            Output
4                row 2: empty owner
A1,Meena,20,15   row 3: bad price
A2,,5,10         row 4: repeated stall
A3,Sunil,4,0     total 300
A1,Ravi,2,2
```

Row 1 is good and adds `20 * 15 = 300`. Row 2 has an empty owner, row 3 has price 0, and row 4 uses `A1`, which row 1 already holds.

## Understand The Problem

- A blank row is skipped but keeps its number, so later numbers do not shift.
- Only accepted rows book a stall.
- `"a,,,".split(",")` keeps the empty fields, so the count is still right.

> **Note:** `int()` accepts `+5` and `007`.

## Coming Up With The Solution

### Example 1: a stall freed by a refused row

Take `C4,Asha,two,8` and then `C4,Asha,2,8`. The first row has four full fields, but `int("two")` fails, so it is refused with `bad items` and `C4` is not stored. The second row passes every check, adds 16, and only now `C4` is booked.

**Why this example?** it shows that the set must be filled after the checks, not before.

### Brute force

Find every reason a row could have, keep the first, and search the list of accepted rows for the same stall. It is correct, but that search walks up to 3000 rows for each row, and collecting all reasons does work nobody reads.

### Optimal

Write `read_row`, which checks in the given order and raises `ValueError(reason)` at once. A small helper turns text into a number and checks its least value, so both number fields share it. The set `seen` answers "is this stall taken?" in constant time, and the stall is added as the very last step. The loop catches the error and records the row number with the reason.

## Writing The Solution

Read the input, call `load_register`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(n).

Common mistake: adding the stall to the set before the numbers are checked, so a refused row blocks a correct one.

**Validate fully first, and change your stored data only after that.**
