Lucknow ke ek school me Principal Verma aisi staff meeting chahte hain jisme **har** teacher aa sake. School ka din minute `S` se minute `E` tak chalta hai. `k` teachers me se har ek din ke busy periods ki list deta hai: classes, lab duty, bus duty. Ek busy period do numbers `l` aur `r` hai: teacher minute `l` se minute `r` tak busy hai, yaani minute `l` ke dauraan par minute `r` ke dauraan nahi.

Ek teacher ki list time ke order me hai, aur ek hi teacher ke do periods kabhi overlap nahi karte (ek period theek tab shuru ho sakta hai jab pichhla khatam ho). Alag teachers ke periods kisi bhi tarah overlap kar sakte hain. Kuch periods school ke din se pehle shuru hote hain ya uske baad khatam hote hain, jaise subah ki bus duty.

**Free window** `[S, E)` ke andar time ka wo hissa hai jab koi teacher busy nahi. Usme kam se kam 1 minute hona chahiye, aur wo jitna ho sake utna lamba hona chahiye: wo `S` par ya apne se pehle ke aakhri busy period ke khatam hone par shuru hota hai, aur `E` par ya agle busy period ke shuru hone par khatam hota hai.

**Har din ke liye saare free windows time ke order me print karo.** Pehle windows ki ginti `w` print karo, phir `w` lines me `a b`: sab minute `a` se minute `b` tak free hain. Agar koi free window nahi, to sirf `0` print karo.

Function `freeWindows(S, E, busy)` likho (Python aur C me: `free_windows`) jo saare teachers ke busy periods ek saath leta hai aur ek din ke free windows lautata hai. Ek din me `10^6` minute tak ke lambe periods ho sakte hain, isliye minutes ko ek-ek karke mark karna bahut dheema hai.
