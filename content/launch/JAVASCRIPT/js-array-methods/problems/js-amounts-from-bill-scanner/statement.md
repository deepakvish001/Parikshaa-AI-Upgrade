A shop scans its paper bill book. The scanner gives a list of words made of small letters and digits, one word for each line of the book, like `120rs` or `total`.

A word has an amount only if it **starts with a digit**. The amount is the number made by all the digits at its start: `45rs` gives `45`, `007` gives `7`, `0x9` gives `0`, `rs50` gives nothing.

**Write the function `readAmounts(words)`.** It returns an array of objects `{ line, amount }`, one for each word that has an amount, in the order of the words. `line` is the position of the word in `words`, counting from `1`. An amount of `0` counts like any other.
