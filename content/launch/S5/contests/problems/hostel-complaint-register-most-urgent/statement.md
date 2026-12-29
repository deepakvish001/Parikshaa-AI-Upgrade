For each warden visit, find which waiting complaint is the most urgent at that minute.

The register has `q` lines in time order, each `t u g`.

- If `u > 0`, a **new complaint** is written at minute `t` with urgency `u`. Complaints are numbered `1, 2, 3, ...` in writing order.
- If `u = 0`, the warden comes at minute `t` and **solves one complaint**, which leaves the register.

With `g = 1` a complaint's urgency **grows by 1 every minute** after it is written. With `g = 0` it stays the same.

The warden takes the complaint with the largest urgency **at that minute**; among equals, the smallest number.

**Return the number solved at each visit, in order, or `-1` if none is waiting.**

Write the function `attend(q, t, u, g)`.
