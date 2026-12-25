`n` cranes migrate in a line and take turns leading. At the start they wait in the order `1, 2, …, n`, and crane `i` has strength `s[i]`.

The first crane in the line leads for as many minutes as its strength. Then its strength drops by 1 and it goes to the back of the line. A crane whose strength becomes 0 leaves the line for good. This goes on until no crane is left. Minutes are numbered from 1.

A ringer asks `q` questions. Question `j` gives a minute `t[j]`: **which crane leads during that minute?** If the flight is already over, the answer is `-1`.

Write the function `leaders(n, q, s, t)`, which returns the `q` answers in the order of the questions.
