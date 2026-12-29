**Find the number of placed digits and the number of misplaced digits of a guess at a secret code, using as many pairs as possible.** Both codes are digit strings of the same length, and digits may repeat.

A digit of the guess is **placed** if the secret has the same digit at the same position. Among the positions that are left, a digit of the guess is **misplaced** if it can be paired with an equal digit of the secret at another position. Each digit of the secret can be paired only once.

Write the function `scoreGuess(secret, guess)` (in Python and C: `score_guess`) that returns the two counts.
