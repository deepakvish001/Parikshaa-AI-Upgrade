Hyderabad ka Salar Jung Museum apne Clock Room par hamesha nazar rakhta hai. Duty register me `n` **shifts** hain. Shift teen numbers `g l r` hai: guard number `g` minute `l` se minute `r` tak room me hai. Guard minute `l` ke dauraan wahan hai aur us pal jaa chuka hai jab minute `r` shuru hota hai. Ek guard ki kai shifts ho sakti hain. Ek hi guard ki do shifts kabhi overlap nahi karti, par ek theek tab shuru ho sakti hai jab guard ki pichhli shift khatam ho.

Museum **solo duty** ke liye extra allowance deta hai: wo samay jab room me **theek ek** guard ho. Jab room me koi nahi, ya do ya zyada guards hon, wo solo duty nahi hai.

Accounts office ko teen cheezen chahiye:

- din ka **kul** solo duty samay;
- **sabse zyada** solo duty samay wala guard, aur wo samay. Agar kai guards ka barabar sabse zyada ho, to sabse chhota guard number lo. Agar koi solo duty hai hi nahi, to is hisse ke liye `-1 0` print karo;
- **sabse lamba solo stretch**: sabse lamba bina toote samay jisme ek hi guard akela hai. Agar kisi guard ki shift minute `x` par khatam ho aur usi guard ki agli shift minute `x` par shuru ho, to guard kabhi gaya hi nahi, to stretch chalta rehta hai. Agar guard `A` minute `x` par guard `B` ko duty saunpe, to `A` ka stretch wahan khatam hota hai aur `B` ka naya shuru hota hai.

**Kul solo samay, best guard aur uska solo samay, aur sabse lamba solo stretch, ek line me print karo.**

Function `soloDuty(shifts)` likho (Python aur C me: `solo_duty`) jo ye chaar numbers lautaye. `3 · 10^4` shifts ke liye har samay ke tukde par har shift check karna bahut dheema hai.
