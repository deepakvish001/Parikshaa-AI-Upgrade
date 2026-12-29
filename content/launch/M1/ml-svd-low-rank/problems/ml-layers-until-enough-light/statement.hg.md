Har chahe gaye share `p` ke liye sabse kam singular layers dhundo jo use pahunch jaayein.

`A` me `m` rows aur `n` columns hain. Uski **singular values** $s_1 \ge s_2 \ge \dots$ hain, $\min(m, n)$ tadaad me; layer $i$ $s_i^2$ **light** laati hai. Pehli $k$ layers ke baad share hai

$$\text{share}(k) = \frac{s_1^2 + \dots + s_k^2}{s_1^2 + s_2^2 + \dots + s_{\min(m, n)}^2}$$

aur $\text{share}(0) = 0$. Har wish $p$ 0 se 1 tak hai. **Sabse chhota $k$ dhundo jiska share $p$ tak pahunche.**

Computer round karta hai, isliye share $p$ tak **pahunchta** hai jab $\text{share}(k) \ge p - 10^{-9}$. Tests me share ya to wish ke $10^{-12}$ tak barabar hai ya kam se kam $10^{-8}$ door.

**`layers_needed(A, wishes)` likho.** `A` `(m, n)` float array hai aur `wishes` kisi bhi order me 1-D float array.

**`wishes` jitne lambe do arrays return karo:** poore numbers $k$, aur shares $\text{share}(k)$.

`A` ka har number 0 ho to har $k$ 0 hai aur har share 1 maana jaata hai.
