Meena helps at her family's stationery shop in Pune. All day she writes one number for every sale or payment: the change in the cash box. A sale is a positive number, and money paid out is a negative number. No entry is ever 0. When the shop closes, she writes a **0** to mark the end of the day.

Nobody counts the entries during the day, so the number of entries is **not given**. At night her father checks the book from the **latest entry to the earliest**.

**Print how many entries there were, and then the entries from the last one to the first one.**

Write two functions:

- `readUntilZero()` reads numbers until the 0 marker and returns a list of the numbers before it. The 0 is not an entry, so it is not in the list.
- `reversedList(v)` returns a new list with the values of `v` from the last to the first.

The program around them prints the size of the list and the reversed list. If the very first number is the 0, there were no entries: print `0` and then an empty line.
