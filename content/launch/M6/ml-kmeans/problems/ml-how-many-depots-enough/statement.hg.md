Alag depot gintiyon wali runs ke log se log check karo aur elbow point chuno.

Run $i$ (1 se $m$) ne $k_i$ depots use kiye, bill $B_i$. $k_i$ badhte hain, par **hamesha 1 se nahi**.

**Pehle check:** zyada depots par achhi run kabhi mehngi nahi hoti. Kisi bill ka **theek pehle wale se bada** hona matlab log par bharosa nahi: pehli aisi run ka $k_i$ batao.

**Theek ho** to dono axes ko 0 se 1 tak scale karo:

$$x_i = \frac{k_i - k_1}{k_m - k_1} \qquad y_i = \frac{B_i - B_m}{B_1 - B_m}$$

Pehli run $(0, 1)$ par, aakhri $(1, 0)$ par. Run unke beech ki line se itni neeche hai:

$$g_i = \frac{1 - x_i - y_i}{\sqrt{2}}$$

(upar ho to negative). Jawab sabse **bade** $g_i$ wala $k_i$ hai; sabse bade se `0.000000001` ke andar wale gaps barabar, tab sabse chhota $k_i$.

**`pick_depots(ks, bills)` likho.** Dono `m` lambai ke 1-D whole-number arrays hain. **Teen values return karo:** chuni depot ginti, uska gap $g$, aur "no fault" ke liye `0`. Fault ho to `0`, `0.0` aur pehli kharab run ka $k$. Log theek par flat (saare bills barabar) ya ek hi run ho to $k_1$, `0.0` aur `0` return karo.
