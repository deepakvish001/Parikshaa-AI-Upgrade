**Sabse bade loop ka size nikaalo.** `n` beds hain, number `0` se `n-1`, aur har bed par ek patient. Bed `i` wala patient bed `a[i]` par jaata hai, aur do patients ek hi bed par nahi jaate.

**Loop** kisi bed `i` se shuru hota hai, `a[i]` par jaata hai, phir `a[a[i]]` par, aur aise hi, jab tak wapas bed `i` par na aa jaye. Uska size usme alag-alag beds ki ginti hai. Jo patient usi bed par rehta hai uska loop size 1 ka hai.

Function `largestLoop(n, a)` likho (Python aur C me: `largest_loop`) jo ye size lautaye.
