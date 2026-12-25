Farida khilaune ke ghar banati hai. Ghar ka farsh `R` rows aur `C` columns ka grid hai, jo tiles se poora dhaka hai. Har tile do aisi cells dhakti hai jinki ek side common hai. Farsh letters se banaya gaya hai:

- row me leti hui tile `L` (left cell) aur `R` (right cell) hai;
- column me khadi tile `U` (upar wali cell) aur `D` (neeche wali cell) hai.

Ek move me Farida 2 by 2 cells ka aisa block chunti hai jo theek do tiles se dhaka ho. Wo dono tiles uthati hai aur quarter turn ghumakar wapas rakhti hai: do leti tiles do khadi tiles ban jaati hain, aur do khadi tiles do leti tiles ban jaati hain. Is move ka kharcha `w[i][j]` rupaye hai, jahan `(i, j)` block ki upar-left cell hai.

Tumhe abhi ka farsh aur customer ka manchaha farsh diya gaya hai.

**Pehle farsh ko doosre me badalne ka sabse kam total kharcha batao.** Ye hamesha ho sakta hai.

Function `cheapestTurns(R, C, now, want, w)` likho (Python aur C me: `cheapest_turns`) jo ye kharcha lautaye.
