Sports day hai aur bachche group mein gate se andar aate hain. School ke paas `k` muft caps hain aur wo kismat se `k` bachche chunna chahta hai. Kisi ko pata nahi kitne bachche aayenge, aur gatekeeper ke board par sirf `k` **slots** hain, number 0 se `k - 1`. Kisi bhi waqt ab tak aaye har bachche ka board par hone ka mauka barabar hona chahiye.

Wo bachchon ko aate hue ginta hai, 1, 2, 3 aur aage, **saare** groups mila kar. Har bachche ke saath ek random number $u$ bhi aata hai, 0 ya usse zyada aur 1 se kam. Jis bachche ki ginti $s$ hai:

- Agar $s \le k$ hai, to bachche ka roll number slot $s - 1$ mein jaata hai. Number $u$ kaam nahi aata.
- Agar $s > k$ hai, to $j = \lfloor u \cdot s \rfloor$ nikaalo, yaani $u \cdot s$ bina point ke baad ke digits ke. Agar $j < k$ ho, to ye bachcha slot $j$ wale ki **jagah le leta hai**. Warna board waisa hi rehta hai aur bachcha nahi chuna jaata.

**Class `CapDraw` likho**, chaar methods ke saath:

- `__init__(self, k)`: `k` slots wala khaali board.
- `feed(self, rolls, u)`: ek group andar aata hai. `rolls` poore numbers ka 1-D array hai aur `u` utna hi lamba 1-D float array, queue ke kram mein. Group khaali bhi ho sakta hai. Ye kuch return nahi karta.
- `slots(self)`: board ke roll numbers, slot 0 se. Jab tak `k` se kam bachche aaye hain, ye bhi `k` se kam hote hain.
- `chance(self)`: ab tak aaye kisi ek bachche ke is waqt board par hone ka mauka. $s$ bachche aa chuke hon to ye $k / s$ hai, par jab tak $s \le k$ hai tab tak 1, aur koi na aaya ho to 0.

Class ke aas paas ka program groups padhta hai, har group ke liye `feed` chalata hai aur uske baad `chance()` aur `slots()` print karta hai.
