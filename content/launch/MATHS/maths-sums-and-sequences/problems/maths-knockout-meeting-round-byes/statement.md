A knockout has `n` teams in a line, numbered `1` to `n`. In each round teams are paired from the front: 1st with 2nd, 3rd with 4th, and so on. If the number is odd, the last team in the line gets a **bye**: it goes to the next round without playing. Winners keep their order and form the new line, until one team is left.

Teams `a` and `b` are different, and each wins every match until they play each other. **Find the round in which they play each other, and the total number of byes the two get before that round.** Rounds are numbered from 1.

Write the function `meetRound(n, a, b)` (in Python and C: `meet_round`) that returns the round and the byes. There are `t` independent questions.
