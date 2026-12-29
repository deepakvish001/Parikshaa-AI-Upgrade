A chain of medicine shops gives its home deliveries to one van company. The van's form has four boxes: street, city, state and PIN. The shops have only one line, such as `Plot 110045, M.G. Road, Jaipur - 302 001, Rajasthan`. Last week a parcel for Kota went to Jaipur, because one digit of the PIN was wrong and nobody saw that the city said something else.

`book` maps the first three digits of a PIN to its city and state, such as `"302": {"city": "Jaipur", "state": "Rajasthan"}`.

**Write `split_address(line, book)`.** Return a dict with `street`, `city`, `state`, `pin` and `agrees`:

1. A PIN is six digits, the first not `0`, perhaps with one space after the third. It is never a part of a longer row of digits. If there are several, the **last** is the PIN. `pin` is its six digits, or `None`.
2. Put a comma in the place of the PIN. If `PIN`, `PINCODE` or `PIN code` stands right before it, with only spaces, `:`, `-` or `.` between, that word goes too. Capital letters do not matter.
3. Cut the line at the commas. In every part make several spaces one, and take away spaces, `-`, `:` and `.` at both ends. Drop the empty parts.
4. `city` and `state` come from the book. If there is no PIN, or the book does not have it, both are `None`.
5. Take away the last part that is equal to the city, then the last part that is equal to the state. Capital letters do not matter. `agrees` is `True` if such a city part was there, else `False`.
6. `street` is what is left, joined with a comma and a space. Nothing else is thrown away.
