Ek grid me `R` rows aur `C` columns hain. Messages sirf daayein aur neeche jaate hain.

Kamra `(i, j)` baayein aur upar wale kamre se leta hai. Baayein se aayi har cheez ki `p` copy aur upar se aayi har cheez ki `q` copy bhejta hai:

`v(i, j) = p · v(i, j−1) + q · v(i−1, j)`

Kinare par column `1` ke baayein ek feeder `v(i, 0) = left[i]` hai, aur row `1` ke upar ek feeder `v(0, j) = top[j]` hai.

**Aakhri row aur aakhri column ki gintiyaan modulo `998244353` nikalo.**

Function `relayEdges(p, q, top, left)` likho (Python aur C me: `relay_edges`) jo dono lists lautaye.
