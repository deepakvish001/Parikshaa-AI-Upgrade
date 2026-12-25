A scorer writes one letter for every ball of a cricket match: `d` for a dot ball, `W` for a wicket, and so on. The same letter often comes many times in a row. She wants to shorten the log **inside the same array**, without making a second copy of it.

A **run** is a longest block of neighbouring equal letters. **Replace every run by its letter followed by the length of the run.** A run of length 1 stays as the letter alone. A length of 10 or more is written digit by digit: 12 takes the two places `1` and `2`. Capital and small letters are different.

Write the function `squash(chars)`. It writes the short log at the front of `chars` and returns its length. Use only constant extra memory.
