Train bills mein se wo hatao jo kisi test bill ki lagbhag copy hain. Kuch bill do baar type hue, amount mein kuch paise ka fark, aur copies dono dher mein chali gayin.

Har row mein `d` poore numbers hain. Column $j$ ka apna grid $g_j$ hai. Is column mein value $v$ ka **box** hai

$$\text{box}(v) = \left\lfloor \frac{v}{g_j} + \frac{1}{2} \right\rfloor$$

Brackets matlab wo sabse bada poora number jo andar ki value se upar na ho. To grid 10 ke saath value 24 box 2 mein, 25 box 3 mein, aur -25 box -2 mein hai: theek aadha hamesha **upar** jaata hai.

Do rows **twins** hain jab **har** column mein unke box barabar hon.

**`clean_train(train, test, grid)` likho.** `train` aur `test` 2-D integer arrays hain, `grid` 1-D integer array. **Do cheezein return karo:**

1. `kept`: un train rows ke numbers ka 1-D array jinka test mein **koi** twin nahi, badhte kram mein (rows 0 se gini jaati hain);
2. `seen`: kitni test rows ka train mein kam se kam ek twin hai. Aisi har test row gini jaati hai, barabar wali bhi.

Jo do train rows sirf aapas mein twins hain, dono rakhi jaati hain. Inputs mat badalna.
