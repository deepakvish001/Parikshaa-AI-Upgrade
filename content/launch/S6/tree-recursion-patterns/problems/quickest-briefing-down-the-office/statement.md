Find the earliest minute at which everybody in a binary staff tree has heard a rule, if the head starts at minute `0`.

- Every person has at most a left and a right junior.
- A person's number is the **minutes** their senior needs to explain the rule **to them**. The head's own number is not used.
- A senior explains to **one junior at a time**, in either order.
- A junior who has heard the whole talk can start on their own juniors at once, while the senior goes to the other junior.

**Return that earliest minute.**

Write the function `briefingTime(root)` (in Python and C: `briefing_time`) that returns this minute. `root` is the head; the tree is already built for you from the input.
