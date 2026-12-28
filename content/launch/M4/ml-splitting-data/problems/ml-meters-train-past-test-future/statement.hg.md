Rajkot ki ek baraf factory guess karna chahti hai ki uski machines kitni bijli lengi. Meter rows khuli parchiyon se type hui hain, isliye wo **time ke kram mein nahi hain**, aur kai rows ka din ek hi ho sakta hai. Guess hamesha baad ke dinon ka hota hai, isliye test bhi waisa hi hona chahiye: purane din sikhate hain, baad ke din parkhte hain.

Row `i` din `day[i]` ko padhi gayi aur `use[i]` units dikhati hai. Test rounds mein chalta hai. Round $r = 0, 1, 2, \ldots$ is din se shuru hota hai:

$$s_r = \text{first} + r \cdot \text{horizon}$$

aur har us $s_r$ ke liye ek round hai jo `day` ke aakhri din ke baad nahi hai. Round $r$ mein:

- **Test rows** mein $s_r \le \text{day} < s_r + \text{horizon}$ hota hai.
- $s_r$ se theek pehle ke `gap` din koi use nahi karta, kyunki unki parchiyan office mein der se aati hain. $e_r = s_r - \text{gap}$ maano.
- **Train rows** mein $\text{day} < e_r$ hota hai. Agar `window` 0 se zyada hai, to $\text{day} \ge e_r - \text{window}$ bhi hona chahiye. Agar `window` 0 hai, to saare purane din gine jaate hain.

Round ka **drift** uski test rows ka average use minus train rows ka average use hai. Agar round mein koi test row nahi ya koi train row nahi, to drift `0` hai.

**`future_rounds(day, use, first, window, gap, horizon)` likho.** `day` aur `use` 1-D integer arrays hain. Teen 1-D arrays return karo, har round ki ek value, rounds ke kram mein: train rows ki ginti, test rows ki ginti aur drift. Inputs ko mat badalna. Ek case mein 40,000 rows aur 20,000 rounds ho sakte hain.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
