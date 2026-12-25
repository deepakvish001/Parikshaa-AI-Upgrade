The telegraph at an old post office **stutters**. While sending a message, it may pick one non-empty block of the message and send that block twice in a row. So the original `abcd` can arrive as `abcbcd`.

A message `s` has arrived, and you know that the machine stuttered exactly once.

**How many different original messages are possible?** An original counts once, even if several choices of the block lead to it.

Write the function `countOriginals(s)` (in Python and C: `count_originals`) that returns this number.
