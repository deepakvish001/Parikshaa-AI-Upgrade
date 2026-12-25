The hostel canteen has two food counters, the **dosa counter** and the **paratha counter**. One machine gives out numbered tokens, and every token is for exactly one of the two counters.

The list `dosa` holds the tokens of the dosa counter, and `paratha` holds the tokens of the paratha counter. Both lists are in increasing order, and no number is in both. Some numbers may be missing from both.

The tokens are called **one at a time, smallest number first**. A lamp glows over the counter of the token being called. The first call switches the lamp on. That is not counted as a move.

**Find how many times the lamp moves from one counter to the other, and the largest number of calls in a row from one counter.**

Write the function `lampReport(dosa, paratha)` (in Python and C: `lamp_report`) that returns these two numbers.
