Machines (**sheds**) par ek linear model train karo jo band hote aur wapas aate hain, aur koi row na khoye na do baar use ho.

`n` rows hain. Row `i` ke features `X[i]` (`d` numbers) aur target `y[i]`. Weights `w` 0 se shuru. Rows 0, 1, ..., n−1 order me queue me wait karti hain. Steps 1, 2, 3, ... hain, aur har step me:

1. **Join.** Is step me join karne wale sheds maujood walon me judte hain.
2. **Deal.** Queue ki pehli `G` rows (kam bachi hon to saari) nikaal kar, taash ki tarah ek ek karke, maujood sheds ko shed number ke badhte order me baar baar baanti jaati hain jab tak khatam na hon. Koi shed na ho to koi row nahi li jaati aur step kuch nahi karta.
3. **Go dark.** Is step me band hone wale sheds ab band hote hain, kuch bhejne se pehle. Unki is step ki rows queue ke **aage** wapas, row number ke badhte order me, aur unused ginti hain. Shed baad ke step me dobara join karne tak bahar hai.
4. **Update.** $R$ wo rows hain jinka shed ab bhi hai. Har ek ka weights par barabar khinchaav hai, chahe kitni bhi pahunchi hon. Saare errors purane $w$ par:

$$w = w - \frac{\eta}{G} \sum_{i \in R} (w \cdot X_i - y_i)\, X_i$$

Din us step ke baad khatam hota hai jisme aakhri row use hui.

**`day_with_dark_sheds(X, y, lr, G, S, events)` likho.** `X` ki shape `(n, d)`, `y` ki `(n,)`, `lr` $\eta$ hai aur shed numbers 0 se `S − 1`. `events` `(E, 3)` shape ka integer array hai; row `step, shed, kind` hai, jahan kind 1 yaani join aur 0 yaani band. Rows **kisi bhi order me** hain. Step 1 se pehle koi shed nahi. Aakhri step ka number, final weights, aur har `S` shed ki kitni rows use hui return karo. Aakhri step ke baad ke events matter nahi karte. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
