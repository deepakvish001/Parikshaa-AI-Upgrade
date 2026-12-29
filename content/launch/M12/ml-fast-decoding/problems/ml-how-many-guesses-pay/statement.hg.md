Speculative decoding me kitne guesses `k` sabse achha speed-up dete hain, har tarah ke text ke liye aur ek shared `k` ke roop me.

Chhota **draft** model agle `k` tokens ek ke baad ek guess karta hai. Phir bada model sab ek call me check karta hai. Wo pehle refusal tak guesses rakhta hai, aur aakhri rakhe guess ke baad hamesha **apna ek token** jodta hai.

Text `M` tarah ka aata hai. Kind `m` ke liye `A[m, j]` chance hai ki guess `j + 1` rakha jaaye, **ye dekhte hue ki pehle ke saare rakhe gaye**. Refusal ke baad kuch nahi ginta. `k` guesses wala ek round leta hai

$$T_k = 1 + k \cdot c + k \cdot v$$

Yahan `c` draft model ka ek step aur `v` har guess par bade model ka extra kaam hai. Plain decoding `k = 0` hai: time 1 me ek token. Ek kind ke liye `k` ka **speed-up** round ke expected tokens bhaag `T_k` hai.

Server **ek shared `k`** bhi use kar sakta hai. `share[m]` positive whole number hai: likhe `sum(share)` tokens me `share[m]` kind `m` ke hain. Shared speed-up: in saare tokens ke liye plain decoding ka time, bhaag har round me `k` guesses wala time. Jo kind ek round me average $E$ tokens likhti hai use har token ke liye $T_k / E$ time lagta hai.

**`best_guess_counts(A, share, c, v)` likho.** `A` ki shape `(M, K)` hai. 0 se `K` tak har `k` use ho sakta hai. Chaar cheezein return karo: har kind ke best `k` ka integer array, un speed-ups ka float array, best shared `k`, aur uska speed-up. Zyada se zyada `1e-9` farak wale speed-ups barabar hain: wo **sabse chhota** `k` lo jiska speed-up best minus `1e-9` se kam nahi. Inputs ko mat badalna.
