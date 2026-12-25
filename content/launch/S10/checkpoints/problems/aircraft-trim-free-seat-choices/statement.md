Passengers of a small aircraft board one after another in a fixed order. Each one sits on the left side or on the right side. Some have already chosen: the string `s` has `L` or `R` for them. The others have `?`, and **you choose their sides**.

After each passenger sits down, the **tilt** is the difference between the number of people on the left and on the right (without sign). The pilot wants the largest tilt seen at any time during boarding to be as small as possible.

You choose all the `?` sides before boarding starts, knowing the whole string. **Find the smallest possible value of the largest tilt.**

Write the function `smallestTilt(s)` (in Python and C: `smallest_tilt`).
