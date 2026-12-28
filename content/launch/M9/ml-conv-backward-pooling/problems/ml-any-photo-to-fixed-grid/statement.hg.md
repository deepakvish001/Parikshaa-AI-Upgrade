Ek school apne students ki photos bahut se phones se leta hai, isliye har photo ka size alag hai. Network ki aakhri layer ko theek `a` rows aur `b` columns ka grid chahiye. Isliye hum har photo ko, size kuch bhi ho, `a · b` boxes mein kaatte hain aur har box ka **average** lete hain.

Photo `x` ka shape `(C, H, W)` hai: channels, rows, columns. Box row `i` (0 se) photo ki rows $\lfloor iH/a \rfloor$ se shuru karke $\lceil (i+1)H/a \rceil$ se pehle tak leti hai. Box column `j` photo ke columns $\lfloor jW/b \rfloor$ se shuru karke $\lceil (j+1)W/b \rceil$ se pehle tak leta hai. Yahan $\lfloor \cdot \rfloor$ neeche round karta hai aur $\lceil \cdot \rceil$ upar. Jab size barabar nahi bantta, to paas paas ke boxes ek row ya column **share** karte hain. Grid photo se bada bhi ho sakta hai. `a = b = 1` ho to akela box poori photo hai.

Aage ki layers `(C, a, b)` shape ka `g` wapas bhejti hain: $g = \partial L / \partial out$, yaani har average ke saath loss $L$ kitni tezi se badalta hai.

**`pool_to_grid(x, g, a, b)` likho.** `(C, a, b)` shape ka `out`, yaani averages, aur `(C, H, W)` shape ka `dx` $= \partial L / \partial x$ return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
