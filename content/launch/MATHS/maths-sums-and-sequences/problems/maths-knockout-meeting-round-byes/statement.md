A gully cricket knockout has `n` teams standing in a line, numbered `1` to `n`. In each round the teams are paired from the front: 1st with 2nd, 3rd with 4th, and so on. If the number of teams is odd, the last team in the line gets a **bye**: it goes to the next round without playing. The winners keep their order and form the new line. This goes on until one team is left.

Teams `a` and `b` are two different teams. Suppose each of them wins every match it plays until they play each other.

**Find the round in which `a` and `b` play each other, and the total number of byes the two teams get before that round.** Rounds are numbered from 1.

Write the function `meetRound(n, a, b)` (in Python and C: `meet_round`) that returns the round and the byes. There are `t` independent questions.
