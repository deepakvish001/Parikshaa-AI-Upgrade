Kolhapur ka ek hostel model ko sikhata hai ki naya student kaunsi **wing** maangega. Table mein roll number reh gaya, aur model ajeeb tarah se achha ho gaya. Clerks alag alag desk par baith kar baari baari roll number de rahe the, isliye ho sakta hai ki number ke andar hi wing chhupi ho.

Ise jaanchne ke liye ek poora number $m$ lo aur do students ko ek group mein rakho jab unke roll number ko $m$ se divide karne par remainder barabar ho. Phir har student ki wing ka andaza group ke **baaki** students se lagao:

- andaza wahi wing hai jo baaki mein sabse zyada hai; wings barabar hon to sabse chhota wing number;
- jo student group mein akela hai uske liye koi andaza nahi, aur ye galat gina jaata hai.

$$\text{share}(m) = \frac{\text{number of right guesses}}{n}$$

**`best_wheel(roll, wing, top)` likho.** `roll` `n` alag alag roll numbers ka 1-D integer array hai, `wing` 0 se shuru hone wale wing numbers ka 1-D integer array, aur `top` ek poora number. Teen cheezein return karo: 2 se `top` tak ka wo $m$ jiska share sabse bada hai (kai barabar hon to sabse chhota $m$), wo share, aur **plain** share, yaani $\text{share}(1)$: sab ek hi group mein hain aur roll number kuch nahi batata. 60000 students aur `top` 500 ho sakta hai, isliye ek $m$ ka kaam jaldi hona chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
