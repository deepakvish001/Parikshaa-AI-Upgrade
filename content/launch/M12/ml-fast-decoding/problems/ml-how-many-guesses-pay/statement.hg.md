Ek chhota **draft** model agle `k` tokens ka andaza ek ke baad ek lagata hai. Phir bada model un sabko ek hi call mein check karta hai. Wo pehle refusal tak ke andaze rakhta hai, aur aakhri rakhe hue andaze ke baad hamesha **ek apna token** jodta hai.

Text `M` kism ka aata hai. Kism `m` ke liye `A[m, j]` wo chance hai ki andaza `j + 1` rakha jaaye, **jab usse pehle ke saare andaze rakhe gaye hon**. Ek refusal ke baad aage ka kuch nahi gina jaata.

`k` andazon wale ek round mein itna time lagta hai:

$$T_k = 1 + k \cdot c + k \cdot v$$

Yahan `c` draft model ka ek step hai aur `v` har andaze par bade model ka extra kaam. Plain decoding `k = 0` hai: time 1 mein ek token.

Ek kism ke liye `k` ka **speed-up** hai: ek round ke expected tokens bhaag `T_k`.

Server sabke liye **ek hi shared `k`** bhi rakh sakta hai. `share[m]` positive whole number hai: likhe gaye `sum(share)` tokens mein se `share[m]` kism `m` ke hain. Shared speed-up hai: in saare tokens par plain decoding ka time, bhaag har round mein `k` andaze lagane par laga time. Jo kism ek round mein average $E$ tokens likhti hai, use har token par $T_k / E$ time lagta hai.

**`best_guess_counts(A, share, c, v)` likho.** `A` ka shape `(M, K)` hai. 0 se `K` tak har `k` chal sakta hai. Chaar cheezein return karo: har kism ke best `k` ka integer array, un speed-ups ka float array, best shared `k`, aur uska speed-up. Jin speed-ups mein `1e-9` tak ka farq ho, wo barabar maane jaate hain: **sabse chhota** `k` lo jiska speed-up best minus `1e-9` ke barabar ya zyada ho. Inputs ko mat badalna.

Ye server ka hisaab hai; yahan koi model nahi chalta.
