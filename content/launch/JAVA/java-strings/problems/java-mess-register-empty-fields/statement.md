Split one row of a mess register into its boxes, keeping the blank boxes.

**Write `static String[] fields(String row, String mark)`.** Return the boxes of `row` from left to right.

- `mark` is a String of one character that separates the boxes. It is one of `.` `|` `,` `;` `+` or `*`, and is to be taken as that plain character.
- **Every blank box must stay**, also at the start and at the end: a row with `m` marks has exactly `m + 1` boxes.
- An empty `row` has one blank box.

For every row the program prints the number of boxes and then each box inside `[` `]`.
