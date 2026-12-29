Wo words dhoondho jo ek dukaan ke reviews mein baaki sab se **zyada baar** kahe gaye.

`counts[i, w]` dukaan $i$ ke reviews mein word $w$ ki ginti hai. Chuni dukaan ke liye $a_w$ word $w$ ki uski ginti aur $A$ unka sum; $b_w$ saari **doosri** dukaanon mein milakar ginti aur $B$ unka sum. $V$ columns ki ginti, aur $s > 0$ har ginti mein judta hai.

$$\text{score}(w) = \ln \frac{(a_w + s) \, / \, (A + s V)}{(b_w + s) \, / \, (B + s V)}$$

**`stand_out(counts, shop, s, least, k)` likho.** `counts` 2-D whole-number array hai aur `shop` row number. Sirf $a_w \ge$ `least` wale words chune ja sakte hain, lekin $A$, $B$, $V$ **saare** words se. Do arrays return karo: sabse bade score wale `k` words ke numbers, best pehle, aur unke scores (`k` se kam qualify hon to sab). Compare se pehle 9 decimals tak round; tie mein chhota word number. Inputs ko mat badalna.
