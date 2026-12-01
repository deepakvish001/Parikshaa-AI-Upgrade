Pune–Nashik highway par `n` hoardings hain. Hoarding `i` toll plaza se `x[i]` metre door hai (jagahein badhte kram me di gayi hain), aur uski lights ka brightness score `h[i]` hai. Ek dheemi, purani hoarding ka score **negative** bhi ho sakta hai.

Ek ad agency ek campaign ke liye **do** hoardings `i < j` kiraye par lena chahti hai. Dono itni paas honi chahiye ki driver ek hi hisse me dono dekh sake: `x[j] − x[i] ≤ k`. Theek `k` metre ka fark chalta hai. Agency ek jode ko ye rating deti hai

`h[i] + h[j] + (x[j] − x[i])`

kyunki dono ke beech lamba hissa brand ko driver ke dimaag me zyada der rakhta hai.

**Saare chalne wale jodon me sabse badi rating print karo.** Agar koi do hoardings ek doosre se `k` metre ke andar nahi hain, to `NO PAIR` print karo.

Jaise, `k = 5`, jagahein `1 3 4 8 10 15` aur scores `4 −2 6 1 3 −1` ke saath, sabse achha joda 1 aur 4 wali hoardings hain: `4 + 6 + 3 = 13`.

Ek function `bestPair(x, h, k)` likho (Python aur C me `best_pair`). 35000 tak hoardings ho sakti hain, aur `k` poora highway dhak sakta hai, to har hoarding ke liye har pehle ki hoarding jaanchna bahut dheema hai. Rating lagbhag `3 · 10^9` ho sakti hai, to 64-bit integers lo (C++ aur C me `long long`, Java me `long`).
