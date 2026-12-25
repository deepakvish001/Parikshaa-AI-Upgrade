Ek coal field ke paas do boreholes khode gaye. Har ek ka ek log hai: ek string jisme upar se neeche har metre ke liye ek letter hai, jo rock ka kind batata hai. Pehle dono jagah same layers thi, lekin zameen hil gayi. Log `A` aur log `B` ka farak samjhane ke liye tum dono ko upar se neeche, order me, padhte ho aur poora in hisson me baantte ho:

- **Pair:** `A` ka agla metre aur `B` ka agla metre saath hain. Letters same hon to ye free hai, alag hon to kharcha `change` hai.
- **Lost block:** ek log ke agle `L ≥ 1` metres ka doosre log me koi partner nahi. Iska kharcha `open + step · L` hai.

Ek block sirf ek log me hota hai. Agar `A` ka lost block `B` ke lost block ke bilkul bagal me hai, to wo do blocks hain aur dono `open` dete hain.

**Dono logs samjhane ka sabse kam total kharcha batao, agar wo zyada se zyada `limit` hai.** Agar sabse kam kharcha `limit` se bada hai, to jawab `-1` hai.

Function `matchCost(a, b, change, open, step, limit)` likho (Python aur C me: `match_cost`) jo jawab lautaye.
