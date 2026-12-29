**Find how many students in a line can see the stage.**

`n` students face the stage, student `1` nearest to it, student `i` has height `h[i]`. The last `p` students stand on a step that makes each `s` units taller. A student **can see** when their height (with the step, if on it) is strictly greater than the height of **every** student in front, with the step counted for them too. Student `1` can always see.

Write `seeStage(n, p, s, h)` (in Python and C: `see_stage`), which returns this count.
