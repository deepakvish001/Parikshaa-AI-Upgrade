At a bank counter the teller types a short note for every customer. An **amount** in a note is written as `Rs`, then **at most one** space, then one or more digits, as in `Rs500` or `Rs 20`.

The `Rs` of an amount must not have a letter or a digit just before it, so `Hrs5` and `2Rs5` hold no amount.

**Write the function `read_note(note)`.** It returns a tuple of three integers:

1. how many amounts the note holds,
2. their sum,
3. the index in the note (counted from 0) where the `R` of the **first** amount stands, or `-1` if there is none.

The program around your function reads the notes and prints the three numbers.
