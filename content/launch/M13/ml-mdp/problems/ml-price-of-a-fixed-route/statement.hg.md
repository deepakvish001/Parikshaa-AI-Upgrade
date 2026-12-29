Ek fixed random policy ki exact value nikaalo, `K` alag reward sheets ke liye ek saath.

**`route_price(pi, P, R, end, gamma)` likho.** `pi` `(S, A)`: stop $s$ par lane $a$ lene ka chance $\pi_{s,a}$. `P` `(S, A, S)`: chance $P_{s,a,s'}$ ki lane $a$ phir $s'$ par le jaaye. `R` `(S, A, K)`: sheet $k$ par likha number $R_{s,a,k}$. `end` 0 aur 1 ka array hai, end stop ke liye 1. Ek trip baad likha $\gamma$ guna gina jaata hai, do trips baad $\gamma^2$ guna, aur aise hi. **end** stop par aur kuch nahi likha jaata.

$V_{s,k}$ sheet $k$ ka expected discounted total hai, us din ke liye jo stop $s$ se shuru ho aur end stop tak chale, ya koi na mile to hamesha.

**`V` return karo, shape `(S, K)`.**

- End stop wali `pi`, `P`, `R` rows bacha hua kachra hain: unse jawab nahi badalna chahiye, aur end stop ki price har sheet par 0 hai.
- `gamma` theek 1 ho sakta hai. Tab vaada hai ki policy wali lanes se har stop se kisi end stop tak pahuncha ja sakta hai.
