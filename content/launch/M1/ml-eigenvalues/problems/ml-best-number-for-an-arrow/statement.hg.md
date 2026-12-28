Ek photo shop copy ki bhi copy banati hai. Rang `n` ink amounts ki list hai, plain grey se naapi hui, isliye amount negative bhi ho sakta hai. Copy machine rang $v$ ko $Av$ bana deti hai, jahan `A` ek fixed `n × n` table hai.

Owner ko har rang ke liye ek seedha label chahiye: "ye $\mu$ guna tez nikalta hai" (bolo "mu"). Ye kam hi baar exact hota hai. Number $\mu$ ka **gap** uski galti ki length hai:

$$\text{gap}(\mu) = \|Av - \mu v\| = \sqrt{\sum_{i=0}^{n-1} \left((Av)_i - \mu \cdot v_i\right)^2}$$

**`best_numbers(A, V)` likho.** `A` ek `n × n` float array hai, jo hamesha apne transpose ke barabar nahi hota. `V` ek `m × n` float array hai jiski **har row mein ek rang** hai. Har rang ke liye wo $\mu$ nikalo jiska gap sabse chhota ho. Length `m` ke do arrays return karo: ye numbers, aur unke gaps.

- $\mu$ koi bhi real number ho sakta hai, negative bhi.
- `n` zeros wale rang ke liye har number ka gap 0 hai. Uske liye `0` aur `0` do.
- Ek call mein 20000 rang ho sakte hain, isliye `m × m` table memory mein nahi aati.

Pehle sabse achha $\mu$ kaagaz par nikalo: ek rang ke liye gap ka square, $\mu$ ka ek seedha saada curve hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
