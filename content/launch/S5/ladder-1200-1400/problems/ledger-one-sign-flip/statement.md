Lalaji keeps the accounts of his cloth shop in Chandni Chowk in a long ledger. The whole account of the season is written as **one line**: numbers, the signs `+` and `-`, and brackets. A bracket groups the entries of one trader, and a `-` in front of a bracket takes away everything inside it. For example, `1-(2-(3-4))` means `1 - (2 - (3 - 4)) = 1 - 3 = -2`.

His munim admits that he may have copied **one sign wrongly**. Lalaji is an optimist. He wants to know the best the account can be:

**Change at most one sign, a `+` into a `-` or a `-` into a `+`, and print the largest value the line can have.**

Changing nothing is also allowed. Only `+` and `-` can be changed; numbers and brackets stay as they are.

In the example, changing the last `-` gives `1-(2-(3+4)) = 1 - (2 - 7) = 6`, and no other change is better, so the answer is `6`.

The rules of the line:

- It has only digits and the characters `+ - ( )`, with no spaces.
- A number has 1 to 10 digits, no leading zero (but `0` itself is allowed), and is at most `10^9`.
- Every `+` or `-` stands **between** two parts: there is no sign at the start of the line or right after `(`.
- Brackets are never empty, and every `(` has its `)`.

Write the function `bestAfterOneFlip(s)`, which returns that largest value. In Python and C the name is `best_after_one_flip`. The line can have `200000` characters and `100000` signs, so trying each change and working out the whole line again is far too slow. Brackets can be nested `100000` deep.
