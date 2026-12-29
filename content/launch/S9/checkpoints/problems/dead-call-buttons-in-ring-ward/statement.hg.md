**Circle me aage badhte hue pehla aur aakhri dead bed batao.**

- Circle me `n` beds hain, number `1` se `n` tak; bed `n` ke baad bed `1` aata hai. Har bed par ek call button hai.
- **Beds ke ek lagataar hisse** ke buttons dead hain. Ye hissa bed `n` se bed `1` par bhi ja sakta hai. Baaki saare buttons chalte hain.
- Tumhe ek number `L` pata hai: kam se kam `L` lagataar buttons dead hain, aur kam se kam `L` lagataar buttons chalte hain. Dead hissa kahan hai ya kitna lamba hai, ye nahi pata.
- `ask(i)` true deta hai agar bed `i` ka button dead hai. Ise zyada se zyada `ceil(n / L) + 2 · ceil(log2 L)` baar bula sakte ho. Ek call zyada hui to program `Too many questions` ke saath band ho jaata hai.

Function `findDead(n, L, ask)` likho (Python aur C me: `find_dead`; C me `ask(i)` seedha bulao) jo ye do bed numbers lautaye.
