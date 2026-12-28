Shor bhare platform par ek microphone jo sunta hai wo likhta hai. Recording mein $T$ frames hain, aur har frame ke liye model $K$ symbols mein se har ek ka natural log chance deta hai. Symbol `0` **silence** hai, symbols `1` se `K-1` awaazein hain.

Ek **path** har frame ke liye ek symbol chunta hai. Uska **text** wo hai jo barabar padosiyon ke har jhund ko ek symbol banane aur phir silence hatane ke baad bachta hai: `1 1 0 1 2 2` ka text `1 1 2` hai. Text khaali bhi ho sakta hai.

Jaane pehchaane shabdon ki list batati hai ki kis awaaz ke baad kaunsi awaaz aana pasand karti hai. Text $c_1, \dots, c_m$ ko ye bonus milta hai

$$\text{bonus}(c) = \gamma \cdot \sum_{i=1}^{m} \text{pair}_{c_{i-1}, c_i} \qquad \text{with } c_0 = 0$$

Path ka **weight** uske log chances ka jod plus uske text ka bonus hai. Text ka **total** uske zinda paths par $e^{\text{weight}}$ ke jod ka log hai.

Saare texts nahi rakhe ja sakte. Har frame ke baad, aakhri ke baad bhi:

1. Saare zinda paths ko unke ab tak ke text ke hisaab se group karo, aur har text ka total nikaalo.
2. Texts ko kram mein lagao: bada total pehle, jahan totals 9 decimals tak round karke (`round(x, 9)`) compare hote hain; phir kam symbols wala text; phir wo text jiska symbol pehli alag jagah par chhota hai.
3. Pehle `beam` texts rakho. Baaki texts ke saare paths **mar jaate** hain aur kabhi wapas nahi aate. Agle frame mein har zinda path $K$ mein se har symbol ke saath aage badhta hai.

**`hear(logp, pair, gamma, beam)` likho.** `logp` ka shape `(T, K)` hai aur `pair` ka `(K, K)` (row: pehle wali awaaz, column: nayi awaaz; column 0 kabhi kaam nahi aata). Aakhri frame ke baad kram ka pehla text list ke roop mein return karo, aur uska total, bina round kiye.

Paths ki ginti $K^T$ ki tarah badhti hai, aur $e^{\text{weight}}$ float ke liye bahut chhota ho sakta hai. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
