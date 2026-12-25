A data hall is seen from above. In it stands one glass cold-air enclosure. Its floor shape is a **convex polygon** with `n` corners.

The team plans `q` cable runs. Each run is a straight segment from point `(x1, y1)` to point `(x2, y2)`.

**For every run, say whether the segment has at least one point in common with the enclosure.** The enclosure includes its inside and its walls. So a run that only touches one corner counts, and so does a run that lies fully inside.

Write the function `cableHits(corners, runs)` (in Python and C: `cable_hits`) that returns one answer per run, `1` for yes and `0` for no.
