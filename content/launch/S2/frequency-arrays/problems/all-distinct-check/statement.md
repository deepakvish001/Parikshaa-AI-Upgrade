A quiz club in Bengaluru keeps a bank of questions numbered `1` to `1000`. For each round of the weekly quiz, Meera picks some question numbers from the bank. A round is fair only if **no question is used twice in it**.

Meera has planned `t` rounds. For each round, tell her: **are all its question numbers different?**

Print `YES` if every question number in the round is different, and `NO` if some number appears two or more times. Each round is checked on its own: using the same question in two different rounds is fine.

Write the function `allDistinct(a)`. It gets the question numbers of one round and returns true or false. It uses one count array `cnt` for all rounds, so before it returns, it must set back to `0` the boxes this round used. The code that reads the input and prints `YES` or `NO` is already written.
