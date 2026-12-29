Check karo ki kya roll numbers mein chupke se student ki maangi hui **wing** chhupi hai. Poore number $m$ ke liye do students ek group mein hain jab $m$ se bhaag dene par unke roll numbers ka remainder same ho. Har student ki wing ka andaaza group ke **baaki** students se lagao:

- andaaza wo wing hai jo baakiyon mein sabse zyada hai; tie ho to sabse chhota wing number;
- jo student group mein akela hai use koi andaaza nahi milta, aur ye galat gina jaata hai.

$$\text{share}(m) = \frac{\text{number of right guesses}}{n}$$

**`best_wheel(roll, wing, top)` likho.** `roll` `n` alag roll numbers ka 1-D integer array hai, `wing` 0 se shuru hone wale wing numbers ka 1-D integer array, aur `top` poora number.

**Teen cheezein return karo:** 2 se `top` tak wo $m$ jiska share sabse bada ho (kai barabar hon to sabse chhota $m$), wo share, aur **plain** share, yaani $\text{share}(1)$: sab ek group mein hain aur roll number kuch nahi batata.

60000 students ho sakte hain aur `top` 500 tak, isliye ek $m$ ka kaam tez hona chahiye. Inputs mat badalna.
