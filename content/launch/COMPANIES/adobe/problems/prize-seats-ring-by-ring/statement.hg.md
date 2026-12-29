Grid par ghera dar ghera chalo, har ghere par ulti disha me, aur har `k`-va number likho. Grid me `rows` rows aur `cols` columns hain. Ghera 1 bahari border hai, ghera 2 uske andar bache hisse ka border, aur aise hi aage.

Har ghera apne upar-baaye cell se shuru hota hai. Ghere 1, 3, 5, ... **clockwise** (pehle daayen). Ghere 2, 4, 6, ... **anticlockwise** (pehle neeche). Sirf ek row wala ghera baaye se daaye, aur sirf ek column wala upar se neeche. Har cell par theek ek baar jaate hain.

**Naye ghere par ginti dobara shuru nahi hoti.** Walk ke cell number `k`, `2k`, `3k`, ... ke numbers utha lo, aur **kram se batao.**

Function `prizeTokens(grid, k)` likho (Python aur C me: `prize_tokens`) jo ye list lautaye.
