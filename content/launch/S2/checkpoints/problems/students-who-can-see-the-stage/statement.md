`n` students stand in one line for the school assembly, all facing the stage. Student `1` is nearest to the stage. The height of student `i` is `h[i]`.

The last `p` students of the line stand on a step, which makes each of them `s` units taller. A student **can see the stage** when their height, with the step if they are on it, is strictly greater than the height of **every** student in front of them, with the step counted for those too. Student `1` can always see.

**Find how many students can see the stage.**

Write the function `seeStage(n, p, s, h)` (in Python and C: `see_stage`) that returns this count.
