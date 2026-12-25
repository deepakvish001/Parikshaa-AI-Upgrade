An old telegraph office has a box of letter blocks. There are `m` kinds of letters, and the box has `c[i]` blocks of kind `i`. Blocks of one kind look exactly the same.

A **message** is a row that uses **all** the blocks of the box. Two clerks, Asha and Bela, each set one message, independently. Their messages may be equal.

The **common opening** of two messages is the number of places, counted from the start, at which they agree before the first difference.

**Add the common opening over every ordered pair (message of Asha, message of Bela). Print the sum modulo `1000000007`.**

Write the function `totalOpening(c)` (in Python and C: `total_opening`) that returns the sum.
