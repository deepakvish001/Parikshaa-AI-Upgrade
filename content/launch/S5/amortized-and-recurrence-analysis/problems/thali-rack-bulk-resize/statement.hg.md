Bulk commands me, bharne par double aur chauthai bhare par half hone wale dynamic array ke moves gino.

Rack **1 slot** aur bina kisi thali ke shuru hota hai.

- **Thali aati hai.** Rack **bhara** ho (thalis = slots) to pehle har thali **do guna** slots wale rack me move karo; har ek **1 move**. Phir nayi thali rakho.
- **Thali jaati hai.** Use utaaro. Phir agar rack me 1 se zyada slot hain aur `4 · thalis ≤ slots` hai, to har bachi thali **aadhe** slots wale rack me move karo; har ek 1 move.

Commands bulk me hain:

- `+ k`: `k` thalis aati hain, **ek ke baad ek**;
- `- k`: `k` thalis jaati hain, ek ke baad ek. Kam se kam `k` thalis hamesha hoti hain.

Niyam thali-dar-thali lagte hain. Jaise khaali se `+ 5`: 1 move (rack 1 → 2), phir 2 (rack 2 → 4), phir 4 (rack 4 → 8): 7 moves, aur 8 slots.

**Saari commands ke baad kul moves aur aakhri rack ke slots print karo.**

Functions `addThalis(k)` aur `removeThalis(k)` likho (Python aur C me: `add_thalis` aur `remove_thalis`).

`k` `10^9` aur commands `5 · 10^4` ho sakti hain, to ek-ek karke bahut dheema. Jin thalis par koi move nahi, unhe chhalang maar kar paar karo. Total `2^31` se aage ja sakta hai: 64-bit integers use karo.
