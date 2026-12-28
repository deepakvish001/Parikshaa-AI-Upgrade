`B` salahkaar khet ke `d` numbers se uski yield ka andaaza lagate hain. Sab ek hi rule use karte hain, farq sirf unki saavdhani $\lambda_b$ mein hai. Rows $X$, $y$ par train hokar salahkaar wo $\beta$ dhoondhta hai jisse ye sabse chhota ho

$$\|y - X\beta\|^2 + \lambda_b \|\beta\|^2$$

aur khet $x$ ke liye $x^\top \beta$ jawab deta hai (koi constant nahi judta). Humein unke jawabon ka ek mix chahiye. Salahkaar ko us gaon ke kheton par nahi jaanchna chahiye jisse usne seekha ho, isliye plan ye hai:

1. **Imaandaar andaaze.** Har gaon `v` aur har salahkaar `b` ke liye: `v` ke **bahar** ki saari rows par train karo aur `v` ki rows ka andaaza lagao. Isse `(n, B)` shape ka table $P$ bharta hai.
2. **Weights.** Un saare $w$ mein se jinmein $w_b \ge 0$ aur $\sum_b w_b = 1$ ho, wo $w$ dhoondho jisse $\|y - Pw\|^2 + \mu \|w\|^2$ sabse chhota ho. $\mu > 0$ hai, isliye aisa theek ek hi hai.
3. **Final jawab.** Har salahkaar ko ek baar aur train karo, **saari** rows par, aur naye kheton ke andaaze $w$ se mix karo.

Step 1 ko shabd ke hisaab se karein to hazaaron trainings ho sakti hain, har khet ke 150 tak numbers ke saath. Ise bahut kam kaam mein karna hai, aur phir bhi exact.

**`blend_advisers(X, y, village, lams, mu, new_X)` likho.** `village` mein 0 se `K - 1` tak ke whole numbers hain, kisi bhi kram mein; har gaon ki kam se kam ek row hai aur `K` kam se kam 2 hai. Teen 1-D arrays return karo:

- har salahkaar ke liye uske imaandaar andaazon ke mean squared error ka root, saari `n` rows par;
- weights $w$;
- `new_X` ki rows ke final jawab.

Inputs ko mat badalna.
