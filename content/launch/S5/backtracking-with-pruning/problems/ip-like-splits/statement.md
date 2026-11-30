At the Dussehra mela in Mysuru, every ride ticket carries a code of **four numbers**, each from `0` to `255`, written with dots between them, like `12.0.255.7`. One evening the printer started skipping the dots, and the tickets came out as plain digit strings: `12.0.255.7` became `1202557`.

Arjun at the help desk wants to know which codes a ticket could have been. **For each digit string `s`, print every way to put 3 dots into it so that it becomes a valid code, and then how many there are.**

A valid code has exactly 4 numbers, uses every digit in order, and each number:

- is from `0` to `255`;
- has no leading zero: `0` is fine, but `00`, `01` or `007` are not.

Print the codes in this fixed order: compare the **lengths** of the numbers from left to right, and the code with the **shorter** number at the first place where they differ comes first. (So `1.0.20.3` comes before `10.2.0.3`: the first number has length 1 against length 2.) If there is no valid code, print only `0`.

Write it as a recursive function `place(part, pos, ...)`: `part` numbers are already placed, and the next number starts at position `pos`. It tries the lengths 1, 2 and 3 for the next number, in that order. Prune early: if the digits left are fewer than the numbers still needed, or more than 3 times that, no code can come out of this branch. Write `findCodes(s)` (in Python and C: `find_codes`) that starts the search.
