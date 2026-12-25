There are `n` pull requests in a queue, and pull request `i` needs `a_i` minutes of review. A review meeting takes pull requests from the queue **in order, without skipping**, starting at some position `s`.

The meeting tool gives every pull request of the meeting **the same slot**: the minutes of the slowest one among them. So a meeting with `c` pull requests lasts `c × max` minutes, where `max` is the largest `a` in it.

For each of `q` questions `(s, x)`, **find the largest number of pull requests a meeting that starts at position `s` can take, if it may last at most `x` minutes**. Positions start from 1.

Write the function `meetingLengths(a, s, x)` (in Python and C: `meeting_lengths`) that returns one number for each question.
