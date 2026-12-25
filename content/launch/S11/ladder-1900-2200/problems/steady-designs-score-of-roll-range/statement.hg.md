Ichalkaranji ki ek power-loom factory har kapde ke roll ka design number likhti hai, usi kram me jisme rolls looms se utarte hain: `c[1], ..., c[n]`.

Maalik register ke kisi hisse ko uske **steadiness score** se parakhta hai: sabse bada number `s` jiske liye us hisse me **kam se kam `s` alag designs, har ek kam se kam `s` baar** aate hon.

Jaise, agar kisi hisse ke designs 5, 3, 2 aur 1 baar aate hain, to score 2 hai.

Maalik `q` sawaal poochhta hai, har ek me `l` aur `r`. **Har sawaal ke liye rolls `l` se `r` ka steadiness score nikaalo.**

Function `steadyScores(n, c, queries)` likho (Python aur C me: `steady_scores`) jo sawaalon ke kram me scores lautaye.
