`n` pieces of rock lie in a line; piece `i` has mass `a_i`. There are `q` separate missions, and no mission changes the pieces for another.

A mission is `l`, `r` and `m`: a probe of mass `m` works on pieces `l … r` only. It may catch a piece **whose mass is not larger than the probe's present mass**. The piece then joins the probe, adding its mass. Pieces can be caught in any order, each at most once.

**For every mission, find the largest mass the probe can reach, and how many pieces it has caught then.**

Write the function `probeRuns(a, missions)` (in Python and C: `probe_runs`) that returns the two numbers of every mission.
