**For each student, find the number of letters typed at the canteen counter.**

- `n` orders are waiting, each saved under a name. Students collect them one by one, in the order the names are given.
- For each student, the name is typed **letter by letter**. After each letter the screen shows the waiting orders whose names start with the typed letters.
- Typing stops as soon as the screen shows **only one** order, which must be this student's. If that never happens, the whole name is typed.
- At least one letter is always typed.
- A served order is **no longer waiting**. Two students may have the same name; their orders are different orders.

Write `lettersTyped(names)` (in Python and C: `letters_typed`) that returns the list of numbers.
