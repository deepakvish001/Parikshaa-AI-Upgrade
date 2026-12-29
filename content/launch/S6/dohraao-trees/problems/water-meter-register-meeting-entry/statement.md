**For each question `a b`, print the last entry that the searches for `a` and `b` both pass through.**

- `n` different meter numbers are added to a search tree in the given order. The first is at the top.
- Each new number starts at the top and goes **left** if it is smaller than the number it meets and **right** if larger, until it finds an empty place.
- A search for a number starts at the top and follows the same left and right rule.

Write `meetingEntries(register, questions)` (in Python and C: `meeting_entries`) that returns one number for each question.
