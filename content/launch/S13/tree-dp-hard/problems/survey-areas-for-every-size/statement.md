A cave has `n` chambers. The mouth of the cave is in chamber `1`. For `i = 2, ..., n`, one passage joins chamber `i` to chamber `p_i`, so the chambers form a tree.

The cave is split into **survey areas**. Every chamber is in exactly one area, and each area is connected: you can walk between any two of its chambers without leaving it. The area with chamber `1` is the **mouth area**. It is surveyed by the students and may have any size. Every other area gets a paid team, and a paid team works only if its area has **at least `K`** chambers.

For a fixed `K`, the split is chosen like this:

1. The number of paid teams must be as large as possible.
2. Among the splits with that many paid teams, the mouth area must have as many chambers as possible.

**For every `K` from `1` to `n`, find the number of paid teams and the number of chambers in the mouth area.** The values of `K` do not affect each other.

Write the function `surveyAreas(n, up)` (in Python and C: `survey_areas`) that gives the `n` pairs.
