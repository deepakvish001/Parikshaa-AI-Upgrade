Nagpur ke paas ek canal me `n` reaches ek line me hain. Paani reach `1` se reach `n` tak jaata hai. Reach `i` ka bed abhi `a_i` cm unchai par hai. Tum har reach ko koi bhi whole number unchai `h_i` par set kar sakte ho.

Total kharch ke do hisse hain:

- **Khudai:** reach `i` ka kharch `|h_i - a_i|` hai.
- **Joints:** reach `i` aur `i+1` ke joint par, agar agli reach unchi hai to pump paani uthata hai aur har cm chadhai ke `u_i` lagte hain. Agar agli reach neechi hai to drop wall banti hai aur har cm girawat ke `d_i` lagte hain.

**Sabse kam total kharch nikaalo.**

Function `canalCost(a, u, d)` likho (Python aur C me: `canal_cost`) jo ye kharch lautaye.
