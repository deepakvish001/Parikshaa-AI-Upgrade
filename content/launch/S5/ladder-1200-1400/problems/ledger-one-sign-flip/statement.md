You are given an expression `s` of numbers, `+`, `-` and brackets. **Change at most one sign, a `+` into `-` or a `-` into `+`, and print the largest value the expression can have.**

Changing nothing is also allowed. Numbers and brackets stay as they are. A `-` before a bracket takes away everything inside it: `1-(2-(3-4))` means `1 - (2 - (3 - 4)) = 1 - 3 = -2`. Here changing the last `-` gives `1-(2-(3+4)) = 1 - (2 - 7) = 6`, the best possible.

Rules of the line:

- only digits and `+ - ( )`, with no spaces;
- a number has 1 to 10 digits, no leading zero (but `0` itself is allowed), and is at most `10^9`;
- every `+` or `-` stands **between** two parts: no sign at the start or right after `(`;
- brackets are never empty, and every `(` has its `)`.

Write the function `bestAfterOneFlip(s)` (in Python and C: `best_after_one_flip`), which returns that largest value. The line can have `200000` characters and `100000` signs, so trying each change and working out the whole line again is far too slow. Brackets can be nested `100000` deep.
