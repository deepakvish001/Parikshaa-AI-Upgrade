Anjaan lambai ki queue me se `k` bachche aise rakho ki ab tak aaye har bachche ke rakhe jaane ka chance barabar ho.

Board par `k` **slots** hain, 0 se `k - 1` tak. Bachche groups me aate hain aur 1, 2, 3 ... gine jaate hain, **saare** groups milakar. Har bachcha ek random number $u$ laata hai, 0 ya zyada aur 1 se kam. Ginti $s$ wale bachche ke liye:

- $s \le k$ ho to roll number slot $s - 1$ me jaata hai; $u$ use nahi hota.
- $s > k$ ho to $j = \lfloor u \cdot s \rfloor$ nikaalo (yaani $u \cdot s$ bina point ke baad wale digits ke). $j < k$ ho to bachcha slot $j$ wale ko **replace** karta hai. Warna board waisa hi rehta hai.

**Class `CapDraw` likho:**

- `__init__(self, k)`: `k` slots wala khaali board.
- `feed(self, rolls, u)`: ek group aata hai. `rolls` poore numbers ka 1-D array hai aur `u` utni hi lambai ka 1-D float array, queue order me. Group khaali ho sakta hai. Kuch return nahi karta.
- `slots(self)`: board ke roll numbers, slot 0 se; jab tak `k` se kam bachche aaye hain tab tak `k` se kam.
- `chance(self)`: ab tak aaye kisi ek bachche ke abhi board par hone ka chance. $s$ bachche aa chuke hon to ye $k / s$ hai, par $s \le k$ tak 1, aur koi na aaya ho to 0.

Aas paas ka program groups padhta hai, har ek ke liye `feed` call karta hai aur uske baad `chance()` aur `slots()` print karta hai.
