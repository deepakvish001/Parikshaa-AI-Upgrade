Exam week hai, aur minute `0` par night canteen me `n` orders pade hain. **Ek hi stove** hai, jo `T` minute tak chalta hai, aur ek baar me ek order pakata hai.

Order `i` ko stove par `t[i]` minute chahiye aur wo `v[i]` rupaye ka hai. Bhookhe students jitna zyada wait karte hain, utna kam dete hain: agar order **minute `f` par ready** ho, to canteen ko `v[i] - d[i] * f` rupaye milte hain. Ye negative bhi ho sakta hai.

Cook koi bhi orders, kisi bhi kram me le sakta hai, aur baaki chhod sakta hai; chhoda hua order kuch nahi deta. Har pakaya hua order minute `T` tak ready hona chahiye.

Canteen ke paas **pehle se pack kiya ek tiffin** bhi hai. Usse apni pasand ka **zyada se zyada ek order** serve ho sakta hai: wo order minute `0` par ready hai, stove time nahi leta aur poora `v[i]` deta hai.

**Canteen zyada se zyada total kitne paise le sakti hai, ye batao.**

Function `mostMoney(v, d, t, T)` likho (Python aur C me: `most_money`) jo ye total lautaye.
