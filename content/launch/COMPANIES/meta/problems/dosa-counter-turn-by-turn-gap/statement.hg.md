Ek dosa counter par `n` orders ki list hai, jis kram me aaye; order `i` `a[i]` rupaye ka hai.

Owner ek **shift** dekhta hai: lagataar orders ka koi bhi non-empty tukda. Shift ke andar do helpers baari baari se kaam karte hain: shift ka pehla order **Meena**, doosra **Raju**, teesra Meena, aur aise hi. Har shift me baari dobara Meena se shuru hoti hai.

Shift **special** hai jab Meena ka total minus Raju ka total theek `D` ho. `D` negative ya zero bhi ho sakta hai.

**Kitni shifts special hain, aur sabse lambi special shift me kitne orders hain, print karo** (koi na ho to `0`).

Function `fairShifts(n, d, a)` likho (Python aur C me: `fair_shifts`).
