A village has `n` field junctions joined by `n - 1` farm tracks, so there is exactly one route between any two junctions. A track can be closed with a barrier, and each track has its own closing cost.

On a safety day, some junctions have a **diesel pump** and some other junctions have a **seed depot**. Fire must have no open way from fuel to seed: after closing tracks, **no pump junction may still have an open route to any depot junction**. Pumps may stay connected to pumps, and depots to depots.

**For every day, find the smallest total closing cost.** Every day starts with all tracks open.

Write the function `leastClosing(n, tracks, queries)` (in Python and C: `least_closing`) that returns one cost per day.
