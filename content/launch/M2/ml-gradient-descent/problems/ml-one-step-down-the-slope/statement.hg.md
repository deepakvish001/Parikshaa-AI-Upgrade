Gradient descent ka ek step lagao aur naye weights lautao.

Weight ki **slope** batati hai ki use thoda badhane par loss kitni tezi se badhta hai. Har weight apni slope ke **ulte** chalta hai, slope guna **rate** jitna:

$$w_{\text{new}} = w - \text{rate} \cdot g$$

Yahan $w$ weights ki list hai aur $g$ unki slopes.

**`step_down(w, g, rate)` likho.** `w` aur `g` same lambai ke 1-D float arrays hain; `rate` float.

**Naya float array return karo: ek step baad ke weights.** Slopes jaise hain waise use karo. Call ke baad `w` me wahi numbers hone chahiye jo pehle the: program check ke liye unhe print karta hai. Aas paas ka program cases padhta hai aur results print karta hai.
