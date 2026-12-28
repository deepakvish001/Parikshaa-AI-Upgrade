Nagpur ke ek dance contest mein ek network judge hai. Har dance ke liye uski aakhri layer `c` kachche scores deti hai, har grade ka ek. Kachcha score koi bhi number ho sakta hai, isliye use padhna mushkil hai. Network ke ant mein **shares** hone chahiye: 0 se 1 tak ke numbers jo har row mein judkar 1 bante hain.

Ye kaam karne wale function ko **softmax** kehte hain. Ek row ke scores $z_0, z_1, \ldots, z_{c-1}$ hon to grade $j$ ka share hai

$$p_j = \frac{e^{z_j}}{\sum_{i=0}^{c-1} e^{z_i}}$$

Yahan $e$ natural logarithm ka base hai, lagbhag 2.718, aur sum usi row ke saare grades par chalta hai.

**`scores_to_shares(Z)` likho.** `Z` ka shape `(n, c)` hai: har dance ki ek row, har grade ka ek column. Do arrays return karo:

1. `P`, shape `(n, c)`, har row ke shares ke saath;
2. `winner`, shape `(n,)`, jisme us grade ka number ho, 0 se gina hua, jiska score apni row mein sabse bada hai. Agar kai grades ka score sabse bada ho, to **sabse chhota** number lo.

Scores `-10000` se `10000` tak kuch bhi ho sakte hain, aur shares un sab ke liye sahi hone chahiye. Jo share float ke liye bahut chhota ho wo `0` ho sakta hai. `Z` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
