**Write `couponsLeft(book, roll)`.** It returns the number of coupons of that student. The keys of `book` are roll numbers, and a record may look like `{ mess: { coupons: 5 } }`, but parts of it can be missing:

- the roll number may not be in the book at all,
- the record may have no `mess` (the student does not eat there),
- `mess` may have no `coupons` (none were ever issued).

If any part is missing, return the string `"no record"`. A student with `0` coupons has a record, so the answer is `0`.

The program around your function builds the book and prints your answers.
