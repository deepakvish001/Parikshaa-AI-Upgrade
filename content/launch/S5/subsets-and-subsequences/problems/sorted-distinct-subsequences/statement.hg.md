Word `s` ka **subsequence** uske kuch letters order me rakhta hai; `noon` se `noo` mil sakta hai.

**`s` ka har alag non-empty subsequence dictionary order me, ek line me ek, print karo, phir unki ginti.** Kai tareekon se bana word ek hi baar aata hai: `aba` me pehla `a` aur aakhri `a` same `a` dete hain. Dictionary order me jo word doosre ki shuruaat hai wo pehle: `a`, phir `ab`, phir `b`.

Recursive function `collectSubsequences(s, i, cur, found)` likho (Python aur C me: `collect_subsequences`). Letters `0` se `i − 1` tay hain aur `cur` me rakhe hue hain. Ye letter `i` ko pehle skip karta hai, phir rakhta hai, aur `i = |s|` par `cur` khaali na ho to `found` me daalta hai. `found` ko set rakho aur print se pehle sort karo.
