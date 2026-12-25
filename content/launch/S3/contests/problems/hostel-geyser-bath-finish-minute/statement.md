The hostel geyser runs in a fixed cycle that starts at minute `0`. It gives hot water for `w` minutes, then none for `r` minutes while it heats again, then hot water for `w` minutes, and so on for ever.

So the hot periods are from minute `0` to minute `w`, from minute `w + r` to minute `2w + r`, and so on.

A student is ready at minute `t`. Her bath needs `d` minutes of hot water **without a break**: once she starts, she cannot stop and continue later. She starts as early as possible, but not before minute `t`.

**For each question, find the minute at which her bath ends.** If she can never have such a bath, the answer is `-1`.

Write the function `finishMinute(w, r, t, d)` (in Python and C: `finish_minute`) that returns this minute. It is called once for each question.
