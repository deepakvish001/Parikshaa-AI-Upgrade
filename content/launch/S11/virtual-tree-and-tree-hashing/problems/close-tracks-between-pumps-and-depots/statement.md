`n` junctions are joined by `n - 1` tracks into a tree, and each track has its own closing cost. On each day some junctions have a **diesel pump** and some others a **seed depot**.

**For every day, find the smallest total closing cost so that no pump junction still has an open route to any depot junction.** Pumps may stay connected to pumps, and depots to depots. Every day starts with all tracks open.

Write the function `leastClosing(n, tracks, queries)` (in Python and C: `least_closing`) that returns one cost per day.
