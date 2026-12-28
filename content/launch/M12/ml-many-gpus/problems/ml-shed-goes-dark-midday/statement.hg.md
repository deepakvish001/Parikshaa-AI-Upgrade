Sheds milkar ek linear model train karte hain, par bijli ka bharosa nahi: din mein sheds band hote hain aur wapas aate hain. Koi row na khoni chahiye, na do baar use honi chahiye.

Kul `n` rows hain. Row `i` ke features `X[i]` hain (`d` numbers) aur target `y[i]`. Weights `w` 0 se shuru hote hain. Rows queue mein 0, 1, ..., n−1 ke kram mein khadi hain. Steps ke number 1, 2, 3, ... hain, aur har step mein:

1. **Join.** Is step mein judne wale sheds maujood sheds mein jud jaate hain.
2. **Deal.** Queue ki pehli `G` rows (kam bachi hon to sab) nikaali jaati hain aur taash ke patton ki tarah ek ek karke maujood sheds mein baanti jaati hain, shed number ke badhte kram mein, baar baar, jab tak sab na bant jaayein. Koi shed maujood na ho, to koi row nahi nikalti aur step kuch nahi karta.
3. **Band.** Is step mein band hone wale sheds ab band hote hain, kuch bhejne se pehle. Unki is step ki rows queue ke **aage** laut jaati hain, row number ke badhte kram mein, aur use hui nahi maani jaati. Shed tab tak bahar hai jab tak kisi baad ke step mein phir join na kare.
4. **Update.** $R$ wo rows hain jinka shed abhi bhi maujood hai. Kitni bhi rows pahunchi hon, har ek ka weights par khinchaav barabar hai. Saare errors purane $w$ par liye jaate hain:

$$w = w - \frac{\eta}{G} \sum_{i \in R} (w \cdot X_i - y_i)\, X_i$$

Din us step ke baad khatam hota hai jisme aakhri row use hui.

**`day_with_dark_sheds(X, y, lr, G, S, events)` likho.** `X` ka shape `(n, d)` hai, `y` ka `(n,)`, `lr` $\eta$ hai aur shed numbers 0 se `S − 1` hain. `events` integer array hai, shape `(E, 3)`; ek row `step, shed, kind` hai, jisme kind 1 matlab join aur kind 0 matlab band hona. Iski rows **kisi bhi kram** mein aati hain. Step 1 se pehle koi shed maujood nahi hai. Aakhri step ka number, aakhri weights, aur `S` sheds mein se har ek ki kitni rows use hui, ye return karo. Aakhri step ke baad ke events ka koi matlab nahi. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
