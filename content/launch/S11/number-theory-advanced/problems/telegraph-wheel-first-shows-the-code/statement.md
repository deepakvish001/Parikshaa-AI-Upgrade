A telegraph office protects its messages with a code wheel. The wheel shows a number, and at second `0` it shows `1`. It has a punched tape with `k` multipliers `a[0], ..., a[k-1]`, used in order and then again from the start. In second `1` the number is multiplied by `a[0]`, in second `2` by `a[1]`, and so on; after `a[k-1]` comes `a[0]` again. Each time only the remainder after dividing by the **prime** `p` is kept.

**Find the first second `t ≥ 0` at which the wheel shows `b`. If it never does, answer `-1`.**

Write the function `firstSecond(p, k, b, a)` (in Python and C: `first_second`) that returns this second.
