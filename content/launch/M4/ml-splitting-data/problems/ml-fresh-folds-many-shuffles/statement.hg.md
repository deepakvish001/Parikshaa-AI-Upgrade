Anand ki ek dairy bahut saare booths par milk packets bechti hai. Wo ek row ke packets usi booth ke average se guess karti hai. Team ne rows ko `k` piles mein baanta, rule ko test kiya aur ek score mila. Doosri team ne rows alag tarah se milayi aur alag score paaya. Isliye ab test dohraya jaata hai: `R` alag shuffles, har ek ka ek score, aur ant mein average score aur ye ki scores ek doosre se kitni door hain.

Row `i` booth `booth[i]` ki hai aur `packets[i]` dikhati hai. `orders` ki har line ek shuffle hai: mili hui list ki jagah `p` par row `orders[r][p]` khadi hai. Jagah aur rows ki ginti 0 se shuru hoti hai.

Har shuffle $r$ ke liye:

1. Mili hui list ko taash ki tarah baanto: jagah `p` wali row pile `p mod k` mein jaati hai.
2. Har pile ek baar test pile hai, aur baaki saari piles milkar train pile. Test row ka guess $\hat{y}_i$ usi booth ki **train** rows ka average hai. Agar train pile mein is booth ki koi row nahi, to guess uski **saari** rows ka average hai.
3. Ab har row ka ek guess hai. Shuffle ka score ye hai:

$$S_r = \sqrt{\frac{1}{n} \sum_{i} (y_i - \hat{y}_i)^2}$$

Yahan $y_i$ matlab `packets[i]`. Ant mein `R` scores ka average $\bar{S}$ lo aur unka spread:

$$\text{spread} = \sqrt{\frac{1}{R - 1} \sum_{r} (S_r - \bar{S})^2}$$

Sirf ek shuffle ho (`R = 1`) to spread `0` hai.

**`score_shuffles(booth, packets, orders, k)` likho.** `booth` aur `packets` lambai `n` ke 1-D integer arrays hain, `orders` 2-D integer array hai jisme `R` rows aur `n` columns hain. `R` scores ka 1-D array return karo, phir unka average aur spread. Inputs ko mat badalna. 200 piles ho sakti hain, aur saare shuffles milakar 160,000 rows.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
