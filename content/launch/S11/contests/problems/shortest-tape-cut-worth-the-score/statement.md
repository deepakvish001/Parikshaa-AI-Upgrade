The space agency keeps the telemetry of an old probe on one long tape. The tape is a string `tape` of lowercase letters. The scientists have a list of `m` **signatures**, all different. Signature `i` is a lowercase word `w[i]` with a value `v[i]`.

A **cut** is a contiguous piece of the tape. The **worth** of a cut is counted like this: for every signature, take its value once for every place where it lies completely inside the cut. Places may overlap, and different signatures may overlap too.

The archive wants a cut with worth **at least** `K`.

**Find the shortest such cut. If there are several, take the one that starts earliest.**

Write the function `shortestCut(w, v, K, tape)` (in Python and C: `shortest_cut`) that returns the length of the cut and its 1-based start.
