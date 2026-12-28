`n` kheton ke liye hume baarish `x` millimetre mein aur paidawar `y` quintal mein pata hai. Doosre kheton ki paidawar unki baarish se guess karni hai. Hamara guess bahut simple shuru hota hai aur baar baar sudhara jaata hai.

Pehla guess har khet ke liye ek hi hai: saare `y` ka mean. Phir `M` rounds aate hain. Har round mein:

1. Training khet ka **leftover** $r_i = y_i - F(x_i)$ hai, jahan $F$ ab tak ka guess hai.
2. Ek **cut** $c$ chuno. Jin kheton ka $x \le c$ hai wo left side hain, baaki right side. Har side ko apne leftovers ka mean milta hai: left par $a$, right par $b$.
3. Guess **har** baarish value ke liye badalta hai: $x \le c$ ho to $F(x)$ mein $\text{rate} \cdot a$ judta hai, warna $\text{rate} \cdot b$.

Cut sirf sorted order mein `x` ki do padosi **alag** values ke beech ka midpoint ho sakta hai. Wo cut lo jiska $(r_i - \text{apni side ka mean})^2$ ka mean, training kheton par, sabse kam ho. Jin do cuts ke mean mein `0.000000001` se kam farq ho, wo barabar maane jaate hain; best ke barabar wale sab cuts mein se **sabse chhota** cut lo. Agar saare `x` same hon to koi cut nahi hai, aur guess mean hi rehta hai.

**`fit_leftovers(x, y, rate, M, ask)` likho.** `x` aur `y` ka shape `(n,)` hai, `ask` mein `q` doosre kheton ki baarish hai. `M` rounds ke baad ke `q` guess return karo. `x` ki rows sorted nahi hain. Inputs ko mat badalna. 20000 kheton aur 1000 rounds par, har round mein kheton par Python loop chalana bahut dheema hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
