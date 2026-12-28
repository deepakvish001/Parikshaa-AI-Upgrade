Ek tailor gehre kapde par pattern chhaapta hai, light dye ki ek layer ke baad doosri. Pattern ek table `A` hai jisme `m` rows aur `n` columns hain. Layers uske **singular values** $s_1 \ge s_2 \ge \dots$ se aati hain, yaani table ke stretches: ye $\min(m, n)$ hote hain, aur layer $i$ se $s_i^2$ **light** aati hai. Sabse strong layer hamesha pehle chhapti hai.

Pehli $k$ layers ke baad light ka share hai

$$\text{share}(k) = \frac{s_1^2 + \dots + s_k^2}{s_1^2 + s_2^2 + \dots + s_{\min(m, n)}^2}$$

aur $\text{share}(0) = 0$. Har customer 0 se 1 tak ki ek wish $p$ batata hai. **Har wish ke liye sabse chhota $k$ nikalo jiska share $p$ tak pahunche.**

Computer round karta hai, isliye share $p$ tak **pahuncha** maana jaata hai jab $\text{share}(k) \ge p - 10^{-9}$. Tests mein share ya to wish ke barabar hai, $10^{-12}$ tak, ya usse kam se kam $10^{-8}$ door.

**`layers_needed(A, wishes)` likho.** `A` ek `(m, n)` float array hai aur `wishes` 1-D float array, kisi bhi order mein. `wishes` jitne lambe do arrays return karo: whole numbers $k$, aur shares $\text{share}(k)$. Agar `A` ka har number 0 ho to koi layer nahi chahiye: har $k$ 0 hai, aur har share 1 gina jaata hai.
