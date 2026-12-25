An old telegraph office has `k` keys. Pressing key `i` sends one signal that lasts `len_i` seconds. A **message** is a sequence of key presses, and its duration is the sum of the lengths. Two keys are different signals even if they last equally long.

A message is an **echo** if it is one shorter message written two or more times in a row. For example, with keys `a` and `b`, `abab` is an echo and `abba` is not.

**Count the messages of total duration exactly `T` seconds that are not echoes, modulo `1000000007`.** If no message lasts exactly `T` seconds, the answer is `0`.

Write the function `freshMessages(lengths, T)` (in Python and C: `fresh_messages`).
