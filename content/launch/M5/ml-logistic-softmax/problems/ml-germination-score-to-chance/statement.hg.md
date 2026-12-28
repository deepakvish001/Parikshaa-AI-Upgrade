Ek beej ki dukaan har beej ko ek **score** $z$ deti hai. Zyada score ka matlab beej shayad ugega, kam score ka matlab shayad nahi ugega. Score koi bhi number ho sakta hai, isliye dukaan use 0 aur 1 ke beech ke chance mein badalti hai:

$$p = \frac{1}{1 + e^{-z}}$$

Yahan $e$ lagbhag 2.71828 hai. Score 0 ho to chance aadha hota hai.

Dukaan ko har beej ke liye do logarithm bhi chahiye: $\log(p)$, jab beej ug jaaye, aur $\log(1 - p)$, jab na uge. Dono natural logarithm hain (base $e$).

**`seed_chances(z)` likho.** `z` `n` scores ka 1-D float array hai. Length `n` ke teen arrays return karo: chances $p$, $\log(p)$ ki values aur $\log(1 - p)$ ki values. Bahut bade aur bahut chhote scores par bhi jawab sahi hone chahiye: inmein se har ek finite number hai. `z` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
