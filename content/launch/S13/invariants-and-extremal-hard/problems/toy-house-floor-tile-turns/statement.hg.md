**`R` × `C` grid ki ek domino tiling ko doosri me badalne ka sabse kam total kharcha batao.** Har tile side se jude do cells dhakti hai:

- row me leti tile `L` (left cell) aur `R` (right cell);
- column me khadi tile `U` (upar) aur `D` (neeche).

Ek move me theek do tiles se dhaka 2 by 2 block chuno, dono uthao aur quarter turn ghumakar rakho: do leti tiles do khadi banti hain, ya ulta. Iska kharcha `w[i][j]` rupaye hai, jahan `(i, j)` block ki upar-left cell hai.

Abhi ka floor aur chahiye wala floor diya hai. Ye hamesha ho sakta hai.

`cheapestTurns(R, C, now, want, w)` likho (Python aur C me: `cheapest_turns`) jo ye kharcha lautaye.
