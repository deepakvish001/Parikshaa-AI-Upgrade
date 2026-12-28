Ek model aawaaz se jheel par chidiyaan ginta hai. Lab ab use doosri jheel par le ja rahi hai. Training **phases** mein chalti hai, aur har phase mein kuch layers **frozen** hoti hain: unhe apna seekha hua rakhna hai jab tak baaki seekhti hain.

Network mein $L$ layers hain, jinke weight matrices $W_1, \dots, W_L$ hain, aur koi bias nahi. $H_0 = X$ ke saath, aakhri ko chhod kar har layer $H_l = \max(H_{l-1} W_l, 0)$ deti hai, ek ek number par; aakhri layer $H_{L} = H_{L-1} W_{L}$ deti hai, jisme ek hi column hai, yaani guesses. $\max(z, 0)$ ka slope $z > 0$ par 1 hai aur warna 0. Loss $n$ rows ka mean squared error hai:

$$\text{loss} = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

`forward` sahi hai aur waisa hi rahega. **`train_step(W, V, X, y, frozen, lr, mu, decay)` ko** saari rows par ek step **lena chahiye**, aur lists `W` aur `V` ko badalna chahiye. `V[l]` layer ki velocity hai; uska shape `W[l]` wala hai aur pehle phase se pehle wo zeros hai. Maan lo $g_l$ loss ka $W_l$ ke liye exact slope hai, jab saare weights step se pehle wale hain.

- Jo layer frozen nahi hai, uske liye pehle $V_l \leftarrow \text{mu} \cdot V_l + g_l + \text{decay} \cdot W_l$ (purane $W_l$ ke saath), phir $W_l \leftarrow W_l - \text{lr} \cdot V_l$.
- Frozen layer ke liye (`frozen[l]` 1 hai), $W_l$ aur $V_l$ **dono** bilkul waise hi rehte hain. Baad ke phase mein jab wo frozen nahi rehti, to wahin se aage chalti hai.

Jo layers frozen nahi hain, wo hamesha apna exact slope $g_l$ use karti hain, frozen layers kahin bhi hon.

**Logon ko kya dikhta hai.** `decay` 0 ho to pehle hi step se frozen layer apni jagah rehti hai. Baad ke phase mein frozen hui layer kuch der khisakti rehti hai aur kahin aur jaakar rukti hai. `decay` 0 se zyada ho to har frozen layer chhoti hoti jaati hai. Jo layers frozen nahi hain, wo shuru mein theek dikhti hain.

Program chalta hai. **Galti dhoondo aur `train_step` ko theek karo.**
