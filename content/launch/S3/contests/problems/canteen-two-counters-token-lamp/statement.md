**Find how many times the lamp moves from one counter to the other, and the largest number of calls in a row from one counter.**

There are two food counters, dosa and paratha. Every numbered token is for exactly one of them.

- `dosa` holds the tokens of the dosa counter, and `paratha` those of the paratha counter.
- Both lists are in increasing order, and no number is in both. Some numbers may be missing from both.

Tokens are called **one at a time, smallest number first**. A lamp glows over the counter of the token being called. The first call switches the lamp on; that is not counted as a move.

Write the function `lampReport(dosa, paratha)` (in Python and C: `lamp_report`) that returns these two numbers.
