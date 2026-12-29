**Saare stations check hone ke baad total cost batao.**

- Line `n` stations ke tree ki tarah phailti hai. Station `1` junction hai. Baaki har station `i` ek pehle wale station `p` (`p < i`) se juda hai aur uski urgency `u_i` hai.
- Din `1` se shuru hote hain. Station kisi din **open** hai agar wo junction hai, ya uska parent **kisi pehle din** check ho chuka hai.
- Har din sabse zyada urgency wale do open unchecked stations check hote hain (sirf ek open ho to ek). Barabar urgency par chhota station number pehle.
- Din `d` par check hue station ka cost `u × d` hai.

`waitingCost(n, parent, u)` likho (Python aur C me: `waiting_cost`) jo ye total lautaye.
