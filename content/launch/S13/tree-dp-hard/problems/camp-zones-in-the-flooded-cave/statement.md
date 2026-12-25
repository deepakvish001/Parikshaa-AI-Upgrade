A cave has `n` caverns. The survey team enters at cavern `1`. For `i = 2, ..., n`, one passage joins cavern `i` to cavern `p_i`, so the caverns form a tree.

A **camp zone** is a set of caverns that contains cavern `1` and is connected: from any cavern of the set you can walk to any other without leaving the set.

Rain is coming, and you get `q` forecasts. Each forecast names `k` different caverns that will be flooded. **For each forecast, count the camp zones that contain no flooded cavern.** The forecasts do not affect each other. The counts are huge, so give each one as its remainder when it is divided by `1009`.

Write the function `campZones(n, up, floods)` (in Python and C: `camp_zones`) that gives the `q` answers.
