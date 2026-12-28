Bareilly ki ek kirana chain har bill do baar type karti hai, ek baar counter par aur ek baar office mein. Dono copies aksar poori tarah barabar nahi hotin: amount mein kuch paise ka farq ho sakta hai. Phir bills ko **train** dher aur **test** dher mein baanta gaya, aur kuch copies doosri taraf chali gayin. Jis model ne copy seekh li, wo us test bill ko pehle se jaanta hai.

Har row mein `d` poore numbers hain. Column $j$ ka apna grid $g_j$ hai. Is column mein value $v$ ka **box** hai

$$\text{box}(v) = \left\lfloor \frac{v}{g_j} + \frac{1}{2} \right\rfloor$$

Brackets ka matlab hai wo sabse bada poora number jo andar ki value se upar na ho. To grid 10 ke saath value 24 box 2 mein hai, 25 box 3 mein, aur -25 box -2 mein: theek aadha hamesha **upar** jaata hai.

Do rows **judwa** hain jab unke box **har** column mein barabar hon.

**`clean_train(train, test, grid)` likho.** `train` aur `test` 2-D integer arrays hain, `grid` 1-D integer array hai. Do cheezein return karo:

1. `kept`: un train rows ke numbers ka 1-D array jinka test mein **koi** judwa nahi hai, badhte kram mein (rows 0 se gini jaati hain);
2. `seen`: kitni test rows ka train mein kam se kam ek judwa hai. Aisi har test row gini jaati hai, barabar wali bhi.

Do train rows jo sirf ek doosre ki judwa hain, dono rakhi jaati hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
