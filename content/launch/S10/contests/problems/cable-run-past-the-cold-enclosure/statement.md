For each of `q` straight segments, say whether it has at least one point in common with a **convex polygon** of `n` corners.

- The polygon is the floor of an enclosure. Each segment is a cable run from point `(x1, y1)` to point `(x2, y2)`.
- The polygon includes its inside and its walls. So a run that only touches one corner counts, and so does a run that lies fully inside.

Write the function `cableHits(corners, runs)` (in Python and C: `cable_hits`) that returns one answer per run, `1` for yes and `0` for no.
