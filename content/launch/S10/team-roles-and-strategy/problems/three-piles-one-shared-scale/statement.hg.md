Ek trading team me teen member hain aur ek hi taraazu. Har member ke haath me lot slips ka ek **dher** (pile) hai. Member sirf dher ki upar wali slip de sakta hai, isliye ek dher ke lots dher ke order me weigh hote hain. Alag dheron ke lots kisi bhi tarah mil sakte hain.

Lot ko taraazu par `d` minute lagte hain aur wo **weigh hone tak har minute** `w` rupaye storage fee deta hai: agar weighing minute `F` par khatam ho to fee `w · F` hai. Taraazu minute `0` se shuru hota hai, ek time par ek lot weigh karta hai, rukta nahi, aur lot ko todta nahi.

**Saare lots ki sabse kam total fee batao.**

Function `leastFees(piles)` likho (Python aur C me: `least_fees`) jo ye lautaye. `piles` me `(d, w)` pairs ki teen lists hain, upar wali slip pehle. C me pairs arrays `d` aur `w` me aate hain, dher ke baad dher, aur teeno sizes `size` me.
