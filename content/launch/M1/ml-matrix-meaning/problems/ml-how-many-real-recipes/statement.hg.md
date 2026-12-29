`A` ki wo rows lautao jo apne upar wali rows se nahi ban sakti.

`A` me har recipe ki ek row aur har powder ka ek column hai; value negative ho sakti hai. Recipe **new** hai agar wo **upar wali** recipes ka combination nahi, kisi bhi matra me, negative bhi. Sirf zeros wali row kabhi new nahi. New recipes ki ginti **rank** hai.

Rows alag units use karti hain: ek me $10^{10}$ ke paas ke numbers, agli me $10^{-10}$ ke paas. Computer round bhi karta hai. Isliye ye niyam lagao: recipe me se wo sab nikaal do jo upar wali new recipes samjha deti hain. Agar

$$\text{largest } |\text{leftover}| \le 10^{-9} \cdot \text{largest } |\text{number in this recipe as written}|$$

to kuch nahi bacha aur wo new nahi. Tests me exact leftover ya to 0 hai ya is line se bahut upar.

**`new_recipes(A)` likho.** `A` `(m, n)` float array hai.

**New recipes ke row numbers ki list return karo, 1 se gini, upar se neeche.** Aas paas ka program pehle unki ginti aur phir list print karta hai. `A` ko mat badalna.
