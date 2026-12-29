**Count the milestones at which at least one speaker is heard.** A milestone heard by many speakers is counted once.

- A straight road runs along the x-axis, with a milestone at every whole point `x = 0, 1, 2, ..., L`.
- There are `n` loudspeakers. Speaker `i` stands at `(x_i, y_i)`.
- It is heard at every point whose straight-line distance from it is at most `r_i`.

Write the function `heardPosts(length, speakers)` (in Python and C: `heard_posts`), where each speaker is `(x, y, r)`.
