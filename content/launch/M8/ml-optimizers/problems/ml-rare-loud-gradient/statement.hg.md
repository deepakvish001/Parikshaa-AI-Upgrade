Ek weight $x$ sirf `lo` se `hi` tak ki range mein chal sakta hai. Zyada tar batches use thoda sa ek taraf dhakelte hain. Kabhi kabhi ek batch doosri taraf bada gradient deta hai, aur kul milakar wahi sahi hota hai. Jo trainer use jaldi bhool jaata hai wo galat sire par pahunchta hai.

Kai runs saath saath chalte hain. Ek run mein steps ke number $t = 1, 2, \dots, T$ hain, aur step $t$ ka gradient hai

- `loud`, jab `t % period == phase` ho;
- `-quiet`, baaki har step par.

Step $t$ ka loss $g_t \cdot x$ hai, jisme $x$ step se **pehle** wala hai. Do walkers ek hi `start` se shuru karte hain aur wahi gradients dekhte hain. Dono do fading averages rakhte hain, jo shuru mein 0 hain, aur shuruaati steps ke liye **koi** correction nahi hai:

$$m_t = b_1 m_{t-1} + (1 - b_1) g_t \qquad v_t = b_2 v_{t-1} + (1 - b_2) g_t^2$$

**Plain** walker ka rate $r_t = \frac{lr}{\sqrt{v_t} + eps}$ hai. **Careful** walker wo sabse bada rate $c_t$ leta hai jo na $r_t$ se upar ho aur na us kisi rate se jo wo pehle le chuka hai. Phir har ek apne rate se chalta hai aur range mein wapas rakha jaata hai:

$$x \leftarrow \min(hi, \max(lo,\ x - \text{rate} \cdot m_t))$$

Walker ka **regret** uske $T$ losses ka sum hai, minus wo sabse chhota sum jo range ka koi ek fixed point unhi gradients par pa sakta tha.

**`two_walkers(loud, quiet, period, phase, start, steps, lo, hi, lr, b1, b2, eps)` likho.** Pehle paanch 1-D arrays hain, har run ki ek entry; baaki akele numbers hain, sab runs ke liye ek hi. Chaar 1-D arrays return karo: plain walker ka aakhri $x$, careful ka aakhri $x$, plain ka regret, careful ka regret. Inputs ko mat badalna.

Hazaaron runs ho sakte hain, hazaaron steps ke saath. Function ke aas paas ka program cases padhta hai aur result print karta hai.
