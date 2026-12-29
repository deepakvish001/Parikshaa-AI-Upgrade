**For each question, find the minute at which the bath ends.** If such a bath is never possible, the answer is `-1`.

A geyser runs in a fixed cycle that starts at minute `0`: hot water for `w` minutes, then none for `r` minutes while it heats again, and so on for ever. So the hot periods are from minute `0` to minute `w`, from minute `w + r` to minute `2w + r`, and so on.

- A student is ready at minute `t`.
- Her bath needs `d` minutes of hot water **without a break**: once she starts, she cannot stop and continue later.
- She starts as early as possible, but not before minute `t`.

Write the function `finishMinute(w, r, t, d)` (in Python and C: `finish_minute`) that returns this minute. It is called once for each question.
