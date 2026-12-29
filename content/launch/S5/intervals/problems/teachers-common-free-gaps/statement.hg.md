Tumhe `k` teachers ke busy periods aur minute `S` se minute `E` tak ka school day diya hai. Wo time print karo jab **har** teacher free hai.

Busy period do numbers `l` aur `r` hai: teacher minute `l` ke dauraan busy hai aur minute `r` tak, par minute `r` me nahi. Ek teacher ke periods time ke order me hain aur overlap nahi karte (ek theek tab shuru ho sakta hai jab pichhla khatam ho). Alag teachers ke periods kaise bhi overlap kar sakte hain. Kuch school day se pehle shuru ya uske baad khatam hote hain.

**Free window** `[S, E)` ke andar ka wo hissa hai jab koi teacher busy nahi. Usme kam se kam 1 minute hota hai aur wo jitna lamba ho sake utna hota hai.

**Har din ke liye windows ki ginti `w` print karo, phir time ke order me `w` lines `a b`**: minute `a` se minute `b` tak sab free hain. Koi free window na ho to sirf `0` print karo.

`freeWindows(S, E, busy)` function likho (Python aur C me: `free_windows`) jise saare teachers ke busy periods ek saath milte hain aur jo ek din ke free windows lautaata hai. Periods `10^6` minutes tak phail sakte hain, isliye minutes ko ek ek karke mark karna bahut slow hai.
