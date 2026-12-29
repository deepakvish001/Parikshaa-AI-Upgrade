For every `K` from `1` to `n`, split a tree of chambers into areas and report the number of paid teams and the size of the mouth area.

- There are `n` chambers, and the mouth of the cave is in chamber `1`. For `i = 2, ..., n`, one passage joins chamber `i` to chamber `p_i`, so they form a tree.
- The cave is split into **survey areas**. Every chamber is in exactly one area, and each area is connected: you can walk between any two of its chambers without leaving it.
- The area with chamber `1` is the **mouth area**. It may have any size.
- Every other area gets a paid team, which works only if its area has **at least `K`** chambers.

For a fixed `K`, the split is chosen like this:

1. The number of paid teams must be as large as possible.
2. Among those splits, the mouth area must have as many chambers as possible.

**Return both numbers for every `K`.** The values of `K` do not affect each other.

Write `surveyAreas(n, up)` (in Python and C: `survey_areas`) that gives the `n` pairs.
