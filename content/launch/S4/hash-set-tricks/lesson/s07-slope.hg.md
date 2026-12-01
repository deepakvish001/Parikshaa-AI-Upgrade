Points P se hokar 1 line par tab hain jab P se unki directions same hon. Direction ek kadam (dx, dy) hai. Par (1, 2), (2, 4) aur (-3, -6) sab 1 line ke saath ishaara karte hain. 1 key banane ke liye **g = gcd(|dx|, |dy|) se bhaag do**: sab (1, 2) ya (-1, -2) ban jaate hain.

**Ray ya line?** Ray ke liye, jaise ek tower jo 1 direction me bahar dekhta hai, (1, 2) aur (-1, -2) alag hain, to sign rakho. Line ke liye wo same hain, to sign theek karo: agar dx < 0, ya dx = 0 aur dy < 0, to dono palat do.

| (dx, dy) | g | bhaag ke baad (ray key) | line key (sign theek) |
|---|---|---|---|
| (2, 4) | 2 | (1, 2) | (1, 2) |
| (-2, -4) | 2 | (-1, -2) | (1, 2) |
| (-2, 4) | 2 | (-1, 2) | (1, -2) |
| (0, -7) | 7 | (0, -1) | (0, 1) |
| (6, 0) | 6 | (1, 0) | (1, 0) |

gcd(0, 7) = 7, to seedha khada kadam (0, 1) ya (0, -1) ban jaata hai aur use koi khaas case nahi chahiye. Kadam (0, 0) kabhi nahi aata, kyunki 2 points alag hain. Agar points dohra sakte hain, to bhaag dene se pehle copies sambhalo.

**Slope dy/dx ko double kyun nahi?** Khadi line 0 se bhaag deti hai. Badi values wale 2 alag slopes round hokar 1 double ban sakte hain, aur 1 slope 2 tareekon se nikaalne par aakhri bit me alag ho sakta hai. Integers bilkul sahi hote hain.

Bhaag ke baad (dx, dy) ko offset ke saath 1 64-bit key me pack karo, jaise section 4 me. Hal kiya udaharan 4 deewar par wires ke liye yahi karta hai.

**Kharcha:** C tak ki values ke liye gcd O(log C) steps leta hai, to n directions ko group karna O(n log C) leta hai.

**C++:** `<numeric>` se `std::gcd` (C++17) use karo, aur apne function ka naam kabhi `gcd` mat rakho. **Java:** ek chhota loop likho, `while (b != 0) { long t = a % b; a = b; b = t; }`.

> **Note:** gcd se pehle absolute values lo. `std::gcd` hamesha kam se kam 0 wali value deta hai, par negative inputs par haath se likha loop negative g de sakta hai, aur tab division achaanak sign palat deta hai.
