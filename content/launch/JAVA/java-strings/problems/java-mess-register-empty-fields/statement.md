Each row of the hostel mess register is typed as one line. A single **mark** separates the boxes of the row, and different wardens use different marks: `.` `|` `,` `;` `+` or `*`. A box may be blank.

**Write `static String[] fields(String row, String mark)`.** Return the boxes of `row` from left to right. `mark` is a String of one character and is to be taken as that plain character. **Every blank box must stay**, also at the start and at the end: a row with `m` marks has exactly `m + 1` boxes. An empty `row` has one blank box.

For every row the program prints the number of boxes and then each box inside `[` `]`.
