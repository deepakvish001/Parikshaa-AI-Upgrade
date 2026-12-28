Train do ghante late hai, isliye kuch dost do ajeeb dice se board game khel rahe hain. Pehle dice ke faces par 1 se `a` tak ke numbers hain, doosre par 1 se `b` tak. Har dice par har face aane ka chance barabar hai, aur ek dice ka doosre par koi asar nahi hota.

Ek **outcome** ek pair hai (pehle dice ka number, doosre dice ka number). Kul $a \cdot b$ outcomes hain, aur sab ka chance barabar hai. Isliye kisi bhi event $E$ ka chance hai

$$P(E) = \frac{\text{number of outcomes in } E}{\text{number of all outcomes}}$$

Player tab aage badhta hai jab dono numbers ka sum **kam se kam** `s` ho.

**`reach_chance(a, b, s)` likho.** Ise teen whole numbers milte hain aur ye 0 se 1 tak ka chance return karta hai ki sum `s` ya usse zyada ho.

Pair mein jagah ka farq padta hai: do aam dice ke saath (2, 5) aur (5, 2) do alag outcomes hain. Agar `s` itna chhota hai ki har pair wahan pahunch jaata hai, to jawab 1 hai. Agar koi pair nahi pahunchta, to jawab 0 hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
