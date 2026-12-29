For each of `q` forecasts, count the **camp zones** of a tree that contain no flooded cavern.

- There are `n` caverns. For `i = 2, ..., n`, one passage joins cavern `i` to cavern `p_i`, so they form a tree.
- A camp zone is a set of caverns that contains cavern `1` (where the survey team enters) and is connected: you can walk between any two of its caverns without leaving the set.
- Each forecast names `k` different caverns that will be flooded. The forecasts do not affect each other.

**Count the camp zones without any flooded cavern, for every forecast.** The counts are huge, so give each one modulo `1009` (the remainder after dividing by `1009`).

Write `campZones(n, up, floods)` (in Python and C: `camp_zones`) that gives the `q` answers.
