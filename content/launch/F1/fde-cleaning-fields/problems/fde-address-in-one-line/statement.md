Split a one-line address into street, city, state and PIN, and check that its city agrees with its PIN.

Medicine shops send addresses like `Plot 110045, M.G. Road, Jaipur - 302 001, Rajasthan` to a van company. One wrong PIN digit sent a parcel to another city.

**Write `split_address(line, book)`.** `book` maps the first three digits of a PIN to its city and state: `"302": {"city": "Jaipur", "state": "Rajasthan"}`. Capital letters never matter in the comparisons.

1. A PIN is six digits, the first not `0`, perhaps with one space after the third, and never part of a longer row of digits. If there are several, take the **last**.
2. Put a comma in its place. If the word `PIN`, `PINCODE` or `PIN code` (one or more spaces inside) stands right before it, with only spaces, `:`, `-` or `.` between, that word goes too.
3. Cut the line at the commas. In every part make several spaces one, and cut spaces, `-`, `:` and `.` at both ends. Drop empty parts.
4. `city` and `state` come from the book. Without a PIN, or if the book does not have it, both are `None`.
5. Take away the last part equal to the city, then the last part equal to the state.

**Return a dict with `street`, `city`, `state`, `pin` and `agrees`.** `street` is all parts that are left, joined with a comma and a space. `pin` is the six digits or `None`. `agrees` is `True` if step 5 found a city part, else `False`.
