`n` gaon hain. Har `i ≥ 2` ke liye ek raasta gaon `i` ko ek purane gaon `par[i]` se jodta hai, jiska number chhota hai, to kisi bhi do gaon ke beech theek ek route hai. Ek aadmi khachchar ke saath gaon `1` se shuru karta hai, har gaon jaata hai aur gaon `1` wapas aata hai.

- **`i` aur `par[i]` ke beech ka raasta har baar chalne par `eat[i]` kg chaara khaata hai.**
- Khachchar pehli baar kisi gaon me aata hai to use `gift[v]` kg chaara milta hai. Gaon `1` apna gift shuru se pehle hi de deta hai.
- Khachchar kitna bhi chaara utha sakta hai, par **stock kabhi 0 se neeche nahi ja sakta**, raaste ke beech me bhi nahi.
- **Har raasta theek do baar chala jaata hai**: ek baar jaane ke liye aur ek baar wapas. Yaani `par[i]` se `i` gaya, to `i` ke aage ke saare gaon poore karke hi wapas aayega.

**Shuru me kam se kam kitne kg le jaana padega?** Gaon jaane ka order wo khud chunta hai.

Function `smallestStart(n, gift, par, eat)` likho (Python aur C me: `smallest_start`).
