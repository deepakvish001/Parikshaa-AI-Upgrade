A new safety rule reaches the head of an office. The staff form a tree: every person has at most two juniors, a left one and a right one. The number of a person is the **minutes** their senior needs to explain the rule **to them**. The head's own number is not used.

A senior explains to **one junior at a time**, in either order. A junior who has heard the whole talk can start explaining to their own juniors at once, while the senior goes on to the other junior.

**Find the earliest minute at which everybody has heard the rule**, if the head starts at minute `0`.

Write the function `briefingTime(root)` (in Python and C: `briefing_time`) that returns this minute. `root` is the head; the tree is already built for you from the input.
