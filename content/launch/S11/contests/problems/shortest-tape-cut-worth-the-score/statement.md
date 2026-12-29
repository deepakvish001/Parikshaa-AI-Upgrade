A tape is a string `tape` of lowercase letters. There are `m` different **signatures**; signature `i` is a lowercase word `w[i]` with value `v[i]`.

A **cut** is a contiguous piece of the tape. Its **worth**: for every signature, take its value once for every place where it lies completely inside the cut. Places may overlap, and so may different signatures.

**Find the shortest cut with worth at least `K`. If there are several, take the one that starts earliest.**

Write the function `shortestCut(w, v, K, tape)` (in Python and C: `shortest_cut`) that returns the length of the cut and its 1-based start.
