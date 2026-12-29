Us tool mein **bug dhoondho** jo napta hai ki har training step layer ko uske size ke muqable kitna hilata hai.

Layer mein `s` weights hain. `start` mein pehle step se pehle ke weights hain, aur `steps` ki row $i$ mein wo hai jo step $i$ unme **jodta** hai. To step $i$ se pehle weights hain

$$w_i = \text{start} + \text{steps}_1 + \dots + \text{steps}_{i-1}$$

**`move_report(start, steps, low, high)` ko aise kaam karna chahiye.** Numbers ki list $v$ ka size $\|v\| = \sqrt{\sum_j v_j^2}$ hai. Har step ka move hai

$$q_i = \log_{10} \frac{\|\text{steps}_i\|}{\|w_i\|}$$

- Jo step sirf zeros jodta hai, ya saare 0 wale weights se shuru hota hai, uska koi move nahi: use har jagah chhod do.
- Bache steps par $q_i$ ka mean return karo, aur kitne band ke bahar hain, $q_i < \text{low}$ ya $q_i > \text{high}$. Koi step na bache to 0 aur 0.

Inputs ko mat badalna.

**Log kya dekhte hain.** Jab layer ke weights aur steps lagbhag same size ke hon, report sahi hai. Lekin jis layer mein ek do weights 0 ke paas se guzarte hain, wo bahut zyada hilti dikhai jaati hai, lagbhag har step band ke upar, jabki plots mein wo mushkil se hilti hai.

**Dhoondho kya galat hai aur `move_report` theek karo.**
