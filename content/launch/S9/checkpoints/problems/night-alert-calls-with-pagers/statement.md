**Find the smallest minute by which every staff member can know about an emergency.**

- The `n` members form a calling tree. Member `1` is the duty officer. Every other member `i` has one senior `p[i]`, with `p[i] < i`. A member's **juniors** are those whose senior they are.
- At minute `0` the officer learns of the emergency. At the same minute, a **pager message** may be sent to at most `k` other members, so they know at minute `0` too.
- A member who knows phones their own juniors, **one per minute**, in any order. If a member knows at minute `t`, the first junior phoned knows at minute `t + 1`, the next at `t + 2`, and so on.
- A junior who already knows need not be phoned. Members phone at the same time as each other.

Write the function `alertTime(n, p, k)` (in Python and C: `alert_time`).
