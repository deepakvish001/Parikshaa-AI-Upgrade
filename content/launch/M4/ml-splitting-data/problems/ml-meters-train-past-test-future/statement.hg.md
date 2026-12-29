Time wale data par rounds mein test karo: purane din train, baad ke din test. Rows **time order mein nahi** hain aur kai rows ka din same ho sakta hai. Row `i` din `day[i]` ko padhi gayi aur `use[i]` units dikhati hai.

Round $r = 0, 1, 2, \ldots$ is din se shuru hota hai

$$s_r = \text{first} + r \cdot \text{horizon}$$

aur har us $s_r$ ka round hai jo `day` ke aakhri din ke baad nahi. Round $r$ mein:

- **Test rows**: $s_r \le \text{day} < s_r + \text{horizon}$.
- $s_r$ se theek pehle ke `gap` din koi use nahi karta. $e_r = s_r - \text{gap}$ lo.
- **Train rows**: $\text{day} < e_r$. Agar `window` 0 se bada hai to $\text{day} \ge e_r - \text{window}$ bhi zaroori. `window` 0 ho to saare purane din gine jaate hain.

Round ka **drift** test rows ka average use minus train rows ka average use hai. Jis round mein test rows ya train rows na hon uska drift `0`.

**`future_rounds(day, use, first, window, gap, horizon)` likho.** `day` aur `use` 1-D integer arrays hain. Har round ki ek value wale **teen 1-D arrays return karo**, rounds kram mein: train rows ki ginti, test rows ki ginti aur drift. Inputs mat badalna. Ek case mein 40,000 rows aur 20,000 rounds ho sakte hain.
