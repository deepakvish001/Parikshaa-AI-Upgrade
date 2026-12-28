Ek doodh ki van stop se stop jaati hai. Uski rule book tay hai: stop $s$ par driver rasta $a$ ko $\pi_{s,a}$ chance se leta hai (wo dice phenkta hai, taaki koi ek rasta kharab na ho). Phir rasta $a$ use stop $s'$ par $P_{s,a,s'}$ chance se le jaata hai, kyunki kuch raste kisi kisi din band hote hain.

Maalik ek saath `K` sheets rakhta hai: kitne rupaye kamaye, kitne litre gire, kitne minute gaye, aur aise hi. Stop $s$ par rasta $a$ lene se sheet $k$ par number $R_{s,a,k}$ likha jaata hai. Jo ek trip baad likha jaaye wo sirf $\gamma$ guna gina jaata hai, do trip baad $\gamma^2$ guna, aur aise hi aage.

**End** stop par din khatam: kisi sheet par aur kuch nahi likha jaata.

Keemat $V_{s,k}$ sheet $k$ ka expected total hai, inhi discounts ke saath, us din ke liye jo stop $s$ se shuru hota hai aur end stop tak chalta hai, ya hamesha, agar koi end stop na mile.

**`route_price(pi, P, R, end, gamma)` likho.** `pi` ki shape `(S, A)` hai, `P` ki `(S, A, S)`, `R` ki `(S, A, K)`, aur `end` 0 aur 1 ka array hai jismein end stop par 1 hai. `V` return karo jiski shape `(S, K)` ho.

- `pi`, `P` aur `R` ki jo rows end stop ki hain wo purani book ka bacha hua hissa hain: unse jawab nahi badalna chahiye, aur end stop ki keemat har sheet par 0 hai.
- `gamma` theek 1 bhi ho sakta hai. Tab vaada hai ki rule book ke raston se har stop se van kisi end stop tak pahunch sakti hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
