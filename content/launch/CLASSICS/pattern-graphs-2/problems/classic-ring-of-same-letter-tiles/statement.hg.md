Batao ki letters ke grid me ek hi letter ka band loop hai ya nahi. Grid me `h` rows aur `w` columns ki square tiles hain, har ek par ek lowercase letter.

**Ring** tiles par aisa raasta hai jo:

- sirf ek hi letter ki tiles use karta hai,
- har step me aisi tile par jaata hai jiski side saath lagti hai (upar, neeche, left ya right),
- kam se kam `4` alag tiles par jaata hai, kisi par do baar nahi, aur
- apni pehli tile ke bagal me khatam hota hai, taaki wapas us par step karke band ho sake.

**Batao ki grid me kisi bhi letter ki ring hai ya nahi.**

Function `hasRing(grid)` likho (Python aur C me: `has_ring`) jo true ya false lautaye.
