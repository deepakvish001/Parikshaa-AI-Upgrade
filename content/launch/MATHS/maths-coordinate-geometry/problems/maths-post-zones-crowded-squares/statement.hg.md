Ek post office map par `n` delivery zones banata hai. Har zone ek rectangle hai jiski sides map ki lines ke saath hain. Wo corner `(x1, y1)` se corner `(x2, y2)` tak jaata hai. Map unit squares se bana hai, aur zone apne andar ke har unit square ko cover karta hai. Kisi unit square ki **depth** us par cover karne wale zones ki ginti hai. Jo zones sirf side par chhoote hain unka koi square common nahi.

Postmaster us unit square ko **crowded** kehta hai jiski depth kam se kam `k` ho. **Crowded squares ka total area, aur poore map par sabse badi depth batao.**

Function `crowdedArea(n, k, zones)` likho (Python aur C me: `crowded_area`) jo area aur sabse badi depth lautaye.
