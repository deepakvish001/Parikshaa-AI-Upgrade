For each question, find which crane leads during minute `t[j]`.

- `n` cranes wait in the order `1, 2, …, n`, and crane `i` has strength `s[i]`.
- The first crane leads for as many minutes as its strength. Then its strength drops by 1 and it goes to the back of the line.
- A crane whose strength becomes 0 leaves for good.
- This goes on until no crane is left. Minutes are numbered from 1.

Write the function `leaders(n, q, s, t)`. **Return the `q` answers in the order of the questions, with `-1` if the flight is already over.**
