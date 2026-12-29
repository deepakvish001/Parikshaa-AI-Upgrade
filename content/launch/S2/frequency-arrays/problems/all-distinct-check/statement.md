You get `t` rounds of question numbers, each number from `1` to `1000`. For each round, say: **are all its question numbers different?**

Print `YES` if every question number in the round is different, and `NO` if some number appears two or more times. Each round is checked on its own: using the same question in two different rounds is fine.

Write the function `allDistinct(a)`. It gets the question numbers of one round and returns true or false. It uses one count array `cnt` for all rounds, so before it returns, it must set back to `0` the boxes this round used. The code that reads the input and prints `YES` or `NO` is already written.
