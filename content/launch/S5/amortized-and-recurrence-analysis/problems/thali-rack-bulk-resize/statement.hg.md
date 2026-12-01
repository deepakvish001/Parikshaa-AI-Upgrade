Indore ke ek bade wedding caterer ki central kitchen saaf steel thalis ek **rack** par rakhti hai, jise bade ya chhote rack se badla ja sakta hai. Rack **1 slot** aur bina thalis ke shuru hota hai. Store keeper Bablu do niyam maanta hai, bilkul dynamic array ki tarah:

- **Ek thali aati hai.** Agar rack **bhara** hai (thalis = slots), to wo pehle **do guna** slots wala rack laata hai aur har thali usme move karta hai; move ki gayi har thali **1 move** hai. Phir wo nayi thali rack par rakhta hai.
- **Ek thali jaati hai.** Wo use utaarta hai. Phir, agar rack me 1 se zyada slots hain aur thalis slots ki zyada se zyada **ek chauthai** hain (`4 · thalis ≤ slots`), to wo **aadhe** slots wala rack laata hai aur bachi har thali usme move karta hai; har ek 1 move hai.

Waiters bade orders ke saath aate hain, to commands thok me hain:

- `+ k`: `k` thalis aati hain, **ek ke baad ek**;
- `- k`: `k` thalis jaati hain, ek ke baad ek. Rack par hamesha kam se kam `k` thalis hoti hain.

Niyam thali dar thali chalte hain, ek command ke andar bhi. Jaise, khaali rack se `+ 5` pehle 1 move karta hai (rack 1 → 2), phir 2 (rack 2 → 4), phir 4 (rack 4 → 8): 7 moves, aur rack me 8 slots hain.

**Saare commands ke baad kul moves aur aakhri rack ke slots print karo.**

Functions `addThalis(k)` aur `removeThalis(k)` likho (Python aur C me: `add_thalis` aur `remove_thalis`).

`k` `10^9` ho sakta hai aur `5 · 10^4` commands ho sakte hain, to thalis ko ek-ek karke sambhaalna bahut slow hai. Jo thalis koi move nahi karwatin unhe laangh jaao; sirf wo pal maayne rakhte hain jab rack badalta hai. Total `2^31` paar kar sakta hai: 64-bit integers lo.
