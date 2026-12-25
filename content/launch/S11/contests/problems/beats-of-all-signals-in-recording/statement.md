A radio telescope gave the planetarium a recording: a string `s` of lowercase letters. A **signal** is any non-empty substring of `s`. Equal substrings are the same signal.

Look at all the places where a signal starts in `s` (places may overlap). If it starts at two or more places, its **beat** is the **largest integer `g` such that the distance between any two of its starting places is divisible by `g`**. If it starts at only one place, its beat is `0`.

**Find the sum of the beats of all different signals of `s`.**

Write the function `totalBeat(s)` (in Python and C: `total_beat`) that returns this sum.
