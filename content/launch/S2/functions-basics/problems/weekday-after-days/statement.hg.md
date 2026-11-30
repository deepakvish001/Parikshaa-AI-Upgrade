Udaipur me Meera ki daadi sab kuch hafte ke hisaab se plan karti hain: sabzi mandi Thursday ko lagti hai, mandir ka mela Sunday ko. Log unse poochhte rehte hain: "Shaadi aaj se `k` din baad hai. Wo hafte ka kaunsa din hoga?" Meera ek program likhna chahti hai jo daadi ki jagah jawab de.

Dinon ke number hain: **0 Monday hai**, 1 Tuesday, 2 Wednesday, 3 Thursday, 4 Friday, 5 Saturday aur **6 Sunday**. Sunday ke baad phir Monday aata hai.

Tumhe `t` sawaal milte hain. Har sawaal aaj ka day number `d` aur dinon ki ginti `k` deta hai. **Har sawaal ke liye aaj se `k` din baad aane wale din ka naam print karo.**

Kuch baatein yaad rakho:

- `k` 0 ho sakta hai. Tab jawab aaj ka hi din hai.
- `k` 10^18 jitna bada ho sakta hai. Ye 32-bit `int` me **nahi** aata.
- Naam theek aise print karo: `Monday`, `Tuesday`, `Wednesday`, `Thursday`, `Friday`, `Saturday`, `Sunday`.

Isse teen functions se likho:

- `dayAfter(d, k)` wo day number (0 se 6) lautata hai jo day `d` se `k` din baad aata hai;
- `dayName(d)` day number `d` ka **naam** text ki tarah lautata hai, jaise `dayName(0)` `Monday` lautata hai;
- `solve()` ek sawaal sambhalta hai: `d` aur `k` padhta hai aur `dayName(dayAfter(d, k))` print karta hai. Tumhara `main` `t` padhta hai aur `solve()` ko `t` baar bulata hai.
