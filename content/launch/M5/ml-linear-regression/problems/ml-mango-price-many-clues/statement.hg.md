Mandi mein aam ki peti ka bhaav ek saath kai ishaaron par tika hota hai: mithaas, average vajan, tode hue kitne din hue. $n$ biki hui petiyon ke ishaare aur bhaav tumhe pata hain. Peti $i$ ke $d$ ishaare $x_{i1}, \ldots, x_{id}$ hain, aur andaza hai

$$\hat{y}_i = b + w_1 x_{i1} + w_2 x_{i2} + \ldots + w_d x_{id}$$

$b$ **base price** hai aur har $w_j$ ek ishaare ka **weight** hai. Peti $i$ ka asli bhaav $y_i$ ho, to uski galti $y_i - \hat{y}_i$ hai. Tumhe wo numbers chahiye jo galtiyon ke squares ka sum $\sum (y_i - \hat{y}_i)^2$ jitna ho sake utna chhota kar dein.

Ise likhne ka ek saaf tareeka hai. Ishaaron se pehle ones ka ek column lagao aur is table ko $A$ kaho. Isme $n$ rows aur $d + 1$ columns hain. $b$ aur weights ko ek list $\theta$ mein rakho, base price sabse pehle, aur $n$ asli bhaav ko list $y$ mein. Sabse achhe $\theta$ par galtiyan $A$ ke **har column** ke saath balance ho jaati hain:

$$A^\top (y - A\theta) = 0$$

Ye $d + 1$ equations hain aur $d + 1$ unknowns. $A^\top$ wahi $A$ hai jisme rows aur columns ki adla badli ho gayi ho.

**`price_from_clues(X, y, X_new)` likho.** `X` ka shape `(n, d)` hai aur usme ishaare hain, `y` ka `(n,)` hai aur usme bhaav, aur `X_new` ka `(m, d)`: wo petiyan jo abhi biki nahi. Do 1-D arrays return karo: `theta`, lambai `d + 1`, base price sabse pehle, aur nayi petiyon ke `m` andaze wale bhaav. Data ka hamesha ek hi sabse achha jawab hota hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
