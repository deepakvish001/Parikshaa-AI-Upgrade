Ek railway line `n` stations ke tree ki tarah phailti hai. Station `1` junction hai. Baaki har station `i` ek pehle wale station `p` (`p < i`) se judta hai aur uski urgency `u_i` hai.

Ek inspector din `1` se har din kaam karta hai. Koi station kisi din **open** hai agar wo junction hai, ya uska parent station **kisi pehle din** check ho chuka hai. Har din inspector sabse zyada urgency wale do open aur unchecked stations check karta hai (sirf ek open ho to ek). Barabar urgency: chhota station number pehle.

Din `d` par check hue station ka cost `u × d` hai.

**Saare stations check hone ke baad total cost batao.**

Function `waitingCost(n, parent, u)` likho (Python aur C me: `waiting_cost`) jo ye total lautaye.
