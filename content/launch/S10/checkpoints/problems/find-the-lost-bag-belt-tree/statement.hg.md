Ek khoya hua bag belt area me kahin hai. Area me `n` junctions hain jo ek tree ki tarah jude hain. Junction `1` baggage office hai, aur baaki har junction `i` ek belt se junction `p[i]` se latakta hai. Us belt par chalne me `len[i]` seconds lagte hain, dono taraf.

Junction `i` ko check karne me `check[i]` seconds lagte hain. Purane records ke hisaab se sab cases me se `weight[i]` cases me bag junction `i` par milta hai.

Ek tracer second 0 par office se shuru karti hai. **Kisi junction par pehli baar pahunchte hi wo kuch aur karne se pehle use check karti hai.** Airport ka ek niyam aur hai: agar wo belt se `p[i]` se `i` ki taraf utarti hai, to wapas tabhi chadh sakti hai jab `i` aur uske neeche latke saare junctions check ho jayein. Har junction par belts ka kram wo khud chunti hai.

Junction `i` ka **found time** `found[i]` wo second hai jab uska check khatam hota hai. **Saare junctions par `weight[i] × found[i]` ke sum ki sabse chhoti possible value batao.**

Function `leastTotal(n, weight, check, parent, len)` likho (Python aur C me: `least_total`).
