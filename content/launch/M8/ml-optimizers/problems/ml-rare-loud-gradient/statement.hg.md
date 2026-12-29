Ek bounded weight par aise optimiser ko, jiska rate wapas badh sakta hai, us se compare karo jiska rate kabhi nahi badhta.

Weight $x$ `lo` se `hi` ke andar rehta hai. Har run mein steps $t = 1, 2, \dots, T$ hain, aur gradient hai

- `loud` jab `t % period == phase`;
- `-quiet` baaki har step par.

Step $t$ ka loss $g_t \cdot x$ hai, step se **pehle** wale $x$ se. Do walkers `start` se same gradients dekhte hain. Dono 0 se averages rakhte hain, **bina** bias correction:

$$m_t = b_1 m_{t-1} + (1 - b_1) g_t \qquad v_t = b_2 v_{t-1} + (1 - b_2) g_t^2$$

**Plain** walker $r_t = \frac{lr}{\sqrt{v_t} + eps}$ leta hai. **Careful** walker wo sabse bada rate $c_t$ leta hai jo na $r_t$ se upar ho, na pehle use kiye kisi rate se. Har ek apne rate se chalta aur range mein clip hota hai:

$$x \leftarrow \min(hi, \max(lo,\ x - \text{rate} \cdot m_t))$$

**Regret** walker ke $T$ losses ka sum minus wo sabse chhota sum hai jo range ka koi ek fixed point same gradients par de sakta tha.

**`two_walkers(loud, quiet, period, phase, start, steps, lo, hi, lr, b1, b2, eps)` likho.** Pehle paanch 1-D arrays hain, har run ki ek entry; baaki akele numbers. Chaar 1-D arrays return karo: plain ka aakhri $x$, careful ka aakhri $x$, plain ka regret, careful ka regret. Inputs ko mat badalna. Hazaaron runs aur hazaaron steps ho sakte hain.
