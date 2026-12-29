Print an order slip with three boxes of fixed width.

**Write the function `token_slip(room, dish, rate)`** that **returns the slip** as one string:

- the room number, **centred** in `7` places, empty places filled with `*`
- the dish name, on the **left** of `12` places, filled with `.`
- the rate, on the **right** of `6` places, filled with spaces

The three boxes are written as `|room|dish|rate|`. When the empty places of a centred box cannot be split equally, the extra `*` goes to the right. A value longer than its box is written in full, never cut.

The program that reads the orders and prints the slips is written for you.
