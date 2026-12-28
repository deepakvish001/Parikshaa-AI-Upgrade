The classified ads of the archive are full of phone numbers and e-mail addresses of real people. A model must not learn them, so every one is replaced by a mark before training. The rules are exact, so that every cleaner gives the same text.

**Step 1, e-mails.** An *address run* is a maximal run of characters from: English letters, digits, `.`, `_`, `-` and `@`. Dots at the end of a run are not part of it (they stay as they are). What is left is an e-mail when all of these hold:

- it has exactly one `@`, with at least one character before it;
- the part after `@` cut at every `.` gives at least two pieces, and each piece is non-empty and has only letters and digits.

Each e-mail becomes `<EMAIL>`; other runs stay unchanged.

**Step 2, phones**, on the text after step 1. A *digit run* is a maximal run of digits (no digit just before or after it).

- A digit run of exactly 10 digits whose first digit is 6, 7, 8 or 9 becomes `<PHONE>`.
- A `+` followed directly by a digit run of exactly 12 digits that starts with `91` and whose third digit is 6, 7, 8 or 9: the `+` and the 12 digits together become `<PHONE>`.

No other digits change, and a `+` in any other place stays.

**Write `mask_line(text)`.** It returns the masked line, the number of e-mails and the number of phones in it.

The program around your function reads each ad, prints the masked lines, and after each ad prints the counts for the whole ad.
