The reception of a hospital saves every patient form as one line. The boxes of the form are separated by `|`. A patient may leave a box blank, and the nurse must still know **which** box was blank.

**Write the function `int split_fields(char *line, char *field[])`.** Cut `line` into its fields, in place: put a `'\0'` where each `|` was, store in `field[i]` a pointer to the start of field `i` inside `line`, and return the number of fields.

A line with `b` bars always has `b + 1` fields. Some of them may be empty, also the first and the last one. An empty line has one empty field.

`main` reads the forms and prints your fields. It is written for you.
