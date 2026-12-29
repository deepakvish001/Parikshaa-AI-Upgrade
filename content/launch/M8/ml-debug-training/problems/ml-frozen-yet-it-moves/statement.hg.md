Us training step mein **bug dhoondho** jahan **frozen** layers (jinhe apne weights rakhne hain) phir bhi hilti hain.

Network mein $L$ layers hain, weight matrices $W_1, \dots, W_L$, bias koi nahi. $H_0 = X$ ke saath aakhri ko chhodkar har layer $H_l = \max(H_{l-1} W_l, 0)$ deti hai; aakhri $H_{L} = H_{L-1} W_{L}$ deti hai, guesses ka ek column. $\max(z, 0)$ ka slope $z > 0$ par 1, warna 0 hai. $n$ rows par loss hai

$$\text{loss} = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

`forward` sahi hai aur waisa hi rehta hai. **`train_step(W, V, X, y, frozen, lr, mu, decay)` ko** saari rows par ek step karna chahiye, lists `W` aur `V` badalte hue. `V[l]` layer ki velocity hai, `W[l]` ke shape ki, pehle phase se pehle zeros. $g_l$ step se pehle wale weights par $W_l$ ke liye loss ka exact slope hai. Training phases mein chalti hai, har ek ki apni frozen layers.

- Jo layer frozen nahi: pehle $V_l \leftarrow \text{mu} \cdot V_l + g_l + \text{decay} \cdot W_l$ (purana $W_l$), phir $W_l \leftarrow W_l - \text{lr} \cdot V_l$.
- Frozen layer (`frozen[l]` 1 hai): $W_l$ aur $V_l$ **dono** bilkul waise hi rehte hain. Baad ka phase unfreeze kare to wahin se aage chalti hai.

Jo layers frozen nahi, wo hamesha apna exact slope use karti hain, chahe frozen wali kahin bhi hon.

**Log kya dekhte hain.** `decay` 0 par pehle step se frozen layer tiki rehti hai. Baad ke phase mein frozen hui thodi der sarakti rehti hai. `decay` 0 se upar ho to har frozen layer chhoti hoti jaati hai.

**Dhoondho kya galat hai aur `train_step` theek karo.**
