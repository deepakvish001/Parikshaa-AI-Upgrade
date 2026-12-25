A printing press has a printed `proof` of `n` letters. The editor looks for a `line` of `m` letters in it. The line may be placed at any start `i`, so that it lies on `m` neighbouring letters of the proof.

The editor has `k` stamps. One stamp makes an ink blot over at most `w` **neighbouring** positions of the line. A start is **good** if, with at most `k` blots, every position where the line and the proof differ is covered.

**Count the good starts and find the smallest good start.** Starts are counted from 1.

Write the function `blotMatches(proof, line, k, w)` (in Python and C: `blot_matches`) that returns the count and the smallest good start.
