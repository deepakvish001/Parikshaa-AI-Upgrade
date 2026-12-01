Diwali ke hafte me Sharma ji ki mithai ki dukaan par bheed hai. Mithai ke dibbe ka har order ek alag parchi par likha hai, aur har parchi par ek chhota note hai: uske **theek baad** kaunsa order likha gaya. Orders `1` se `n` tak numbered hain, par numbers sirf label hain: parchiyan drawer me kisi bhi kram me ho sakti hain.

`h` din ka pehla order hai. Har order `i` ke liye, `next[i]` wo order hai jo `i` ke theek baad likha gaya, ya `0` agar `i` aakhri hai.

Ek customer cancel karne ke liye phone karti hai. Use apna order number nahi pata; wo bas kehti hai "mera wala aapka likha `k`-va aakhri order tha". To dukaan ko **end se `k`-va order** hatana hai: `k = 1` aakhri order hai, `k = n` pehla order. Uske aage wala order ab uske baad wale order ki taraf point karega.

**Har order book ke liye, bache orders ke amounts print karo, pehle se aakhri tak. Agar koi order na bache, to `empty` print karo.**

Ek function `removeKthFromEnd(nxt, head, k)` likho jo wo order **sirf `next` links badal kar** hataye aur uske baad pehla order lautaye (`0` agar koi nahi). Book par **ek baar** chalo, pehle gine bina, aur `O(1)` extra memory use karo. Tum pointers ya references ke saath asli nodes bana sakte ho, ya input jaise arrays deta hai unhi par kaam kar sakte ho; array wale tareeke me ek index pointer ka kaam karta hai aur `0` `nullptr` / `null` ka.

> **Note:** `k` hamesha 1 aur `n` ke beech hai. Jab `k = n`, pehla order khud cancel hota hai, aur book ab doosre order se shuru hoti hai.
