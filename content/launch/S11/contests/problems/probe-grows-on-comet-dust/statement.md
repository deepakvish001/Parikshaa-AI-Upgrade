A comet has left `n` pieces of rock in a line. Piece `i` has mass `a_i`. A space agency plans `q` separate missions, and no mission changes the pieces for another one.

A mission is given by `l`, `r` and `m`: a probe of mass `m` works on the pieces `l … r` only. It may catch a piece **whose mass is not larger than the probe's present mass**. The piece then joins the probe, and the probe's mass grows by the mass of the piece. The pieces can be caught in any order, each at most once.

**For every mission, find the largest mass the probe can reach, and how many pieces it has caught then.**

Write the function `probeRuns(a, missions)` (in Python and C: `probe_runs`) that returns the two numbers of every mission.
