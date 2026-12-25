A hospital has `n` staff members in a calling tree. Member `1` is the duty officer. Every other member `i` has one senior `p[i]`, and `p[i] < i`. A member's **juniors** are those whose senior they are.

At minute `0` the duty officer learns of an emergency. At the same minute, the control room may also send a **pager message** to at most `k` other members, so they know it at minute `0` too.

A member who knows about the emergency phones their own juniors, **one junior per minute**, in any order. If a member knows at minute `t`, the first junior they phone knows at minute `t + 1`, the next one at `t + 2`, and so on. A junior who already knows need not be phoned. Members phone at the same time as each other.

**Find the smallest minute by which every member can know.**

Write the function `alertTime(n, p, k)` (in Python and C: `alert_time`).
