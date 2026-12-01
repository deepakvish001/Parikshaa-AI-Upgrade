Itarsi junction par yard master Kulkarni ji har train ko chhootne se pehle jaanchte hain. Har coach ki side par ek rake number likha hai. Ek perfect train me engine se guard ke dibbe tak rake numbers kabhi neeche nahi jaate. Ek block ke coaches ka number ek jaisa ho sakta hai, aur wo theek hai.

Ek train me `n` coaches hain jinke rake numbers `c[0]`, `c[1]`, ..., `c[n-1]` hain, engine se peeche ki taraf. Kulkarni ji coaches ke ek jode ko **out of order** kehte hain jab engine ke paas wale coach ka number bada ho: positions `i < j` jahan `c[i] > c[j]`. **Ek jaise number wale** do coaches **out of order nahi** hain.

**Print karo ki coaches ke kitne jode out of order hain.**

Is number ko **inversion count** kehte hain. `7 · 10^4` coaches ki train me lagbhag `2.4 · 10^9` aise jode ho sakte hain, jo `2^31 - 1 = 2147483647` se zyada hai. Ginti ke liye 64-bit integer lo (C++ aur C me `long long`, Java me `long`).

`7 · 10^4` coaches ke liye har jode ko jaanchna bahut dheema hai. Ek recursive function `countInversions(a, tmp, lo, hi)` likho (Python aur C me: `count_inversions`) jo `a[lo..hi]` ko merge sort se sort kare aur uske andar ke out-of-order jode lautaye, aur dono halves ke aar-paar ke jode merge karte waqt gine. Buffer `tmp` ek baar banao, size `n` ka.
