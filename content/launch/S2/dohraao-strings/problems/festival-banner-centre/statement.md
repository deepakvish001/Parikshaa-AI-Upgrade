The Navratri mela in Vadodara has a long LED board at the gate. Pooja runs it. The board shows one line of text at a time, and every line must fill exactly `w` columns. The empty columns are filled with `*`.

Pooja wants every line in the **centre** of the board. So the stars are split between the two sides as evenly as possible. When the number of stars is **odd**, the one extra star goes on the **right** side.

For example, with `w = 11` the line `SALE 50%` (8 characters, the space counts) needs 3 stars: 1 on the left and 2 on the right, so the board shows `*SALE 50%**`.

**Print every line centred in `w` columns, with `*` as padding.**

Each line of text is read as a whole line: it can have spaces inside it, and every space is kept. A line never starts or ends with a space, and it is never longer than `w`. If a line is exactly `w` characters long, it is printed with no stars.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
