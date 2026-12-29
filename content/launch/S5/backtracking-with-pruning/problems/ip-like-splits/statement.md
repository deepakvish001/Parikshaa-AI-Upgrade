Print every way to put 3 dots into a digit string `s` so that it becomes a valid code, and how many there are.

A valid code has exactly 4 numbers, uses every digit in order, like `12.0.255.7`, and each number:

- is from `0` to `255`;
- has no leading zero: `0` is fine, but `00`, `01` or `007` are not.

If the dots of `12.0.255.7` are dropped, the string is `1202557`.

Print codes in this order: compare the **lengths** of the numbers from left to right; the code with the **shorter** number at the first place where they differ comes first. So `1.0.20.3` comes before `10.2.0.3`: the first number has length 1 against length 2. If there is no valid code, print only `0`.

**For each string, print the codes and then their count.**

Write a recursive function `place(part, pos, ...)`: `part` numbers are placed, and the next starts at position `pos`. Try lengths 1, 2 and 3, in that order. Prune: if the digits left are fewer than the numbers still needed, or more than 3 times that, stop. Write `findCodes(s)` (in Python and C: `find_codes`) that starts the search.
