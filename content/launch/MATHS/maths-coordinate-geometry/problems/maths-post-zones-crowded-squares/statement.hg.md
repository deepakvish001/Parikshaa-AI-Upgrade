Unit squares wale map par `n` rectangle zones bane hain. **Crowded squares ka total area aur poore map par sabse badi depth batao.**

- Zone ki sides map ki lines ke saath hain aur wo corner `(x1, y1)` se corner `(x2, y2)` tak jaata hai. Wo apne andar ke har unit square ko cover karta hai.
- Unit square ki **depth** us par cover karne wale zones ki ginti hai.
- Jo zones sirf side par chhoote hain unka koi square common nahi.
- Square **crowded** hai jab uski depth kam se kam `k` ho.

Function `crowdedArea(n, k, zones)` likho (Python aur C me: `crowded_area`) jo area aur sabse badi depth lautaye.
