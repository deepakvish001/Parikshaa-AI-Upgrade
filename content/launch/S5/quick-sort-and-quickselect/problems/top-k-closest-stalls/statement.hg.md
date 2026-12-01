Diwali se pehle ka hafta hai, aur Meena ka parivaar ek bahut lambe highway par rehta hai. Highway par positions ek tay milestone se metres me naapi jaati hain: east positive, west negative. Meena ka ghar position `h` par hai, aur `n` mithai stalls positions `p[0]`, `p[1]`, ..., `p[n-1]` par hain. Kai stalls ek hi position par ho sakti hain.

Kisi stall ki ghar se **doori** `|p - h|` hai. Meena ke paas sirf `k` stalls jaane ka samay hai, to use `k` **sabse paas** wali chahiye.

- Paas wali stalls pehle aati hain.
- Agar do stalls ki doori barabar hai (ghar ke dono taraf ek-ek, ya ek hi position par), to **chhoti position** wali pehle aati hai. Yahi niyam tay karta hai ki aakhri jagah kis stall ko milegi jab kai stalls us par barabar hon.

**`k` sabse paas wali stalls ki positions isi kram me print karo.**

Positions 32-bit `int` me aati hain, par doori `3 · 10^9` tak ho sakti hai, to dooriyan 64-bit numbers se nikalo (C++ aur C me `long long`, Java me `long`).

Ek function `closestK(pos, h, k)` likho (Python aur C me: `closest_k`; C me ye `n` bhi leta hai aur ek array `res` me likhta hai) jo `k` positions lautaye. Saari `n` stalls sort mat karo: `k` sabse paas wali dhoondhne ke liye random pivot wala **quickselect** use karo, phir sirf un `k` ko sort karo. Stalls pehle se doori ke kram me di ho sakti hain, ya sab ek hi jagah.
