Shor wali recording ko CTC texts par beam search se decode karo, aur jo aawazein ek doosre ke baad aana pasand karti hain unke liye bonus jodo.

Recording me $T$ frames hain, aur har frame ke liye model $K$ symbols me se har ek ki natural log chance deta hai. Symbol `0` **khamoshi** hai, symbols `1` se `K-1` aawazein. **Path** har frame ke liye ek symbol chunta hai. Uska **text** wo hai jo barabar padosiyon ke har run ko ek symbol banakar aur phir khamoshiyan hata kar bachta hai: `1 1 0 1 2 2` ka text `1 1 2` hai. Text khaali bhi ho sakta hai.

Text $c_1, \dots, c_m$ ko ye bonus milta hai

$$\text{bonus}(c) = \gamma \cdot \sum_{i=1}^{m} \text{pair}_{c_{i-1}, c_i} \qquad \text{with } c_0 = 0$$

Path ka **weight** uski log chances ka sum plus uske text ka bonus hai. Text ka **total** uske zinda paths par $e^{\text{weight}}$ ke sum ka log hai.

Saare texts nahi rakhe ja sakte. Har frame ke baad, aakhri ke baad bhi:

1. Saare zinda paths ko ab tak ke text se group karo, aur har text ka total nikaalo.
2. Texts ko order karo: bada total pehle, totals 9 decimals tak round karke compare hote hain (`round(x, 9)`); phir kam symbols wala text; phir wo text jiska pehli alag jagah wala symbol chhota hai.
3. Pehle `beam` texts rakho. Baaki texts ke saare paths **mar jaate hain** aur kabhi wapas nahi aate. Agle frame me har zinda path $K$ symbols me se har ek ke saath aage badhta hai.

**`hear(logp, pair, gamma, beam)` likho.** `logp` ki shape `(T, K)` hai aur `pair` ki `(K, K)` (row: pehle wali aawaz, column: nayi aawaz; column 0 kabhi use nahi hota). Aakhri frame ke baad order me pehla text, list ki shakl me, aur uska total bina round kiye return karo.

Paths ki ginti $K^T$ ki tarah badhti hai, aur $e^{\text{weight}}$ float ke liye bahut chhota ho sakta hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
