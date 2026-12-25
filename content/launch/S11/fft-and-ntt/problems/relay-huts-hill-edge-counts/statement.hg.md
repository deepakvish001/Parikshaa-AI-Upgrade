Ek telegraph company ne relay kamron ka grid banaya hai, `R` rows aur `C` columns. Messages sirf daayein aur neeche jaate hain.

Kamra `(i, j)` apne baayein wale aur upar wale kamre se message leta hai. Baayein se aayi har cheez ki wo `p` copy aur upar se aayi har cheez ki `q` copy bhejta hai. To uski ginti `v(i, j) = p · v(i, j−1) + q · v(i−1, j)` hai.

Kinare ke kamron ke liye, column `1` ka "baayan kamra" ek feeder hai jiski ginti `v(i, 0) = left[i]` hai, aur row `1` ke "upar wala kamra" ek feeder hai jiski ginti `v(0, j) = top[j]` hai.

**Aakhri row aur aakhri column ki gintiyaan modulo `998244353` nikalo.**

Function `relayEdges(p, q, top, left)` likho (Python aur C me: `relay_edges`) jo dono lists lautaye.
