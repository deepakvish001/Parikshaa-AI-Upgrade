Nagpur ke district cricket trials me `n` young batters ek ke baad ek bat karte hain, aur har ek kuch runs banata hai. Har batter ke baad coach Deshpande ab tak ke saare scores ka **beech ka score** batate hain, taaki ladkon ko pata chale ki batch kahan khada hai.

`m` scores ka beech ka score sort karne ke baad beech wala score hai: `((m + 1) / 2)`-va sabse chhota, neeche round karke. **Even** `m` ke liye do beech ke score hote hain, aur coach hamesha **neeche** wala batate hain. Barabar scores alag-alag gine jaate hain.

Selectors ko ant me sirf ek number chahiye. **Coach dwara bataye gaye saare `n` beech ke scores ka jod print karo.**

Jaise, scores `40 10 70 30 50` ke saath coach batate hain `40` (sirf 40), `10` (10 aur 40: neeche wala), `40` (10 40 70), `30` (10 30 40 70: neeche wala) aur `40` (10 30 40 50 70). Jod `160` hai.

Ek function `middleSum(scores)` likho (Python aur C me `middle_sum`). 100000 tak batters ho sakte hain, to har batter ke baad saare scores dobara sort karna bahut dheema hai. Jod `10^11` tak ja sakta hai: 64-bit integer lo (C++ aur C me `long long`, Java me `long`).
