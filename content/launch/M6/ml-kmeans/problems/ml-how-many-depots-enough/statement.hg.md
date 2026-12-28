Ek chai company ne depots ki alag alag ginti try ki aur har run ka travel bill likh liya. Zyada depots se bill hamesha ghatta hai, par ek jagah ke baad bachat chhoti ho jaati hai. Tum ye log padh kar wo jagah batao.

Run $i$ (1 se $m$ tak) mein $k_i$ depots the aur bill $B_i$ tha. $k_i$ badhte hain, par **hamesha 1 se nahi**.

**Pehle log ko jaancho.** Zyada depots wala achha run kabhi mehenga nahi hota. Agar koi bill **apne theek pehle wale bill se bada** hai, to wo run atak gaya tha aur log par bharosa nahi: aise pehle run ka $k_i$ batao.

**Agar log theek hai**, to dono axes ko 0 se 1 ke beech scale karo:

$$x_i = \frac{k_i - k_1}{k_m - k_1} \qquad y_i = \frac{B_i - B_m}{B_1 - B_m}$$

Ab pehla run $(0, 1)$ par hai aur aakhri $(1, 0)$ par. Inke beech seedhi line kheencho. Koi run is line se itna neeche hai:

$$g_i = \frac{1 - x_i - y_i}{\sqrt{2}}$$

(upar ho to negative). Jawab wo $k_i$ hai jiska $g_i$ **sabse bada** hai. Jo gaps sabse bade gap se `0.000000001` ke andar hain wo barabar maane jaate hain, aur tab sabse chhota $k_i$ jeetta hai.

**`pick_depots(ks, bills)` likho.** Dono 1-D whole-number arrays hain, lambai `m`. Teen values return karo: chuni hui depots ki ginti, uska gap $g$, aur "koi fault nahi" ke liye `0`. Agar fault hai, to `0`, `0.0` aur pehle faulty run ka $k$ return karo. Agar log theek hai par flat hai (saare bills barabar) ya usme ek hi run hai, to $k_1$, `0.0` aur `0` return karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
