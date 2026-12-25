Ek ghaati me ek line me `n` ropeway stations hain. Station `i` ki height `h[i]` hai. Tum station `1` se shuru karte ho aur tumhe station `n` par khatam karna hai.

Station `i` se tum aage ke station `j` tak ride le sakte ho agar `j − i ≤ k` ho. Ride se `|h[j] − h[i]|` thrill milta hai, kyunki upar jaana aur neeche aana dono mazedaar hain. Station `j` par utarte waqt uski fee `f[j]` deni padti hai. Yaani ek ride tumhare score me `|h[j] − h[i]| − f[j]` jodti hai.

**Station `1` se station `n` tak ke safar ka sabse bada total score batao.** Score negative bhi ho sakta hai.

Function `scenicScore(n, k, h, f)` likho (Python aur C me: `scenic_score`).
