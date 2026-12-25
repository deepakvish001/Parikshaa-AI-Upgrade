Ek bijli board ke `n` poles lines se ek tree me jude hain. Pole `1` substation par hai, aur baaki har pole `i` se ek line pole `parent[i]` tak jaati hai.

Do linemen ek-ek trip karte hain:

- Pehla minute `0` par pole `a` se chalta hai aur pole `b` tak jaata hai.
- Doosra minute `s` par pole `c` se chalta hai aur pole `d` tak jaata hai.

Dono us raaste se jaate hain jisme koi pole dobara nahi aata, aur har line me theek 1 minute lagta hai. Lineman apne start wale minute se lekar aakhri pole par pahunchne wale minute tak grid par hota hai, dono minute shaamil. Uske baad wo ghar chala jaata hai.

**Har trip jodi ke liye wo pehla poora minute nikaalo jab dono linemen ek hi pole par khade hon.** Aisa koi minute na ho to `-1` print karo. Line ke beech me ek doosre ko cross karna nahi gina jaata.

Function `meetMinutes(n, parent, trips)` likho (Python aur C me: `meet_minutes`) jo har trip jodi ke liye ek number lautaye.
