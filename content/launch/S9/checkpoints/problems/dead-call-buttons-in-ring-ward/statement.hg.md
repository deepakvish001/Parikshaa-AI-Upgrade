Ek gol hospital ward me `n` beds circle me hain, number `1` se `n` tak; bed `n` ke baad bed `1` aata hai. Har bed par ek call button hai. Cable ki kharabi se **beds ke ek lagataar hisse** ke buttons dead ho gaye hain. Ye hissa bed `n` se bed `1` par bhi ja sakta hai. Baaki saare buttons chalte hain.

Electrician ko ek number `L` pata hai: kam se kam `L` lagataar buttons dead hain, aur kam se kam `L` lagataar buttons chalte hain. Use ye nahi pata ki dead hissa kahan hai ya kitna lamba hai.

Tum `ask(i)` se ek button test kar sakte ho. Agar bed `i` ka button dead hai to wo true deta hai. Ise zyada se zyada `ceil(n / L) + 2 · ceil(log2 L)` baar bula sakte ho. Ek call zyada hui to program `Too many questions` ke saath band ho jaata hai.

**Circle me aage badhte hue pehla aur aakhri dead bed batao.**

Function `findDead(n, L, ask)` likho (Python aur C me: `find_dead`; C me `ask(i)` seedha bulao) jo ye do bed numbers lautaye.
