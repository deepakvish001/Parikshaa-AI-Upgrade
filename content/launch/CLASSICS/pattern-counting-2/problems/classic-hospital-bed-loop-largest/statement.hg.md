Hospital ke ek ward me `n` beds hain, number `0` se `n-1`, aur har bed par ek patient hai. Aaj raat sab shift honge: bed `i` wala patient bed `a[i]` par jaata hai. Do patients ek hi bed par nahi jaate.

Nurse aise ek **loop** banati hai: kisi bed `i` se shuru karo, phir `a[i]` par jao, phir `a[a[i]]` par, aur aise hi, jab tak wapas bed `i` par na aa jao. Loop ka size usme alag-alag beds ki ginti hai. Jo patient usi bed par rehta hai uska loop size 1 ka hai.

**Sabse bade loop ka size nikaalo.**

Function `largestLoop(n, a)` likho (Python aur C me: `largest_loop`) jo ye size lautaye.
