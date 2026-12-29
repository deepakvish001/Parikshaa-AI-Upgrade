**Decide whether the string `text` fits the `pattern` completely.** The **whole** text must fit the **whole** pattern.

The pattern is read like this:

- a lowercase letter stands for exactly that letter;
- `.` stands for any one letter;
- `*` comes right after a letter or a `.`, and means "that sign, repeated zero or more times".

So `a*` fits the empty string, `a`, `aa` and so on. `.*` fits any run of letters, and the letters in it may differ.

Write the function `fitsSlip(text, pattern)` (in Python and C: `fits_slip`) that returns true or false.
