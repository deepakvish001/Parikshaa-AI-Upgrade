The canteen has `n` orders waiting, each saved under a name. Students come to collect them one by one, in the order in which the names are given in the input.

For each student, the person at the counter types the name **letter by letter**. After each letter, the screen shows the waiting orders whose names start with the typed letters. The counter stops typing as soon as the screen shows **only one** order, which must be this student's. If that never happens, the whole name is typed and the counter picks it by hand. At least one letter is always typed.

After a student is served, that order is **no longer waiting**. Two students may have the same name; their orders are two different orders.

**For each student, find the number of letters typed.**

Write the function `lettersTyped(names)` (in Python and C: `letters_typed`) that returns the list of numbers.
