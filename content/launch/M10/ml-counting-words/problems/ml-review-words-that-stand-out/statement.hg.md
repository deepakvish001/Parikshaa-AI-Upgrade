Kai chai ki dukaanein reviews jama karti hain. Har dukaan mein sabse aam words wahi hain: "good", "chai", "shop". Ek dukaan ke malik ko wo words chahiye jo **yahan baaki jagah se zyada** bole jaate hain.

`counts[i, w]` batata hai ki word $w$ dukaan $i$ ke reviews mein kitni baar aaya. Ek dukaan ko dekho. $a_w$ us dukaan mein word $w$ ki ginti hai aur $A$ uski saari gintiyon ka sum. $b_w$ word $w$ ki ginti hai **baaki** sab dukaanon mein milakar (ye dukaan chhodkar) aur $B$ inka sum. $V$ columns ki ginti hai, aur har ginti mein $s > 0$ joda jaata hai taaki koi share 0 na ho. Score yahan ke share aur baaki jagah ke share ke ratio ka natural log hai:

$$\text{score}(w) = \ln \frac{(a_w + s) \, / \, (A + s V)}{(b_w + s) \, / \, (B + s V)}$$

**`stand_out(counts, shop, s, least, k)` likho.** `counts` 2-D whole-number array hai aur `shop` ek row number. Sirf wo words chune ja sakte hain jinka $a_w \ge$ `least` hai, par $A$, $B$ aur $V$ hamesha **saare** words par liye jaate hain. Do arrays return karo: sabse bade score wale `k` words ke numbers, sabse achha pehle, aur unke scores. Agar `k` se kam words chune ja sakte hain, to sab return karo.

Compare karne se pehle scores ko 9 decimals tak round karo. Round karne ke baad score barabar ho to chhota word number pehle aata hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
