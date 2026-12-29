For each start, find how many pull requests fit into a meeting of at most `x` minutes.

- `n` pull requests are in a queue; pull request `i` needs `a_i` minutes.
- A meeting takes them **in order, without skipping**, starting at position `s`.
- Every pull request in a meeting gets **the same slot**: the minutes of the slowest one. A meeting with `c` pull requests lasts `c × max` minutes, where `max` is its largest `a`.

For each of `q` questions `(s, x)`, **find the largest number of pull requests a meeting starting at position `s` can take if it lasts at most `x` minutes**. Positions start from 1.

Write the function `meetingLengths(a, s, x)` (in Python and C: `meeting_lengths`) that returns one number for each question.
