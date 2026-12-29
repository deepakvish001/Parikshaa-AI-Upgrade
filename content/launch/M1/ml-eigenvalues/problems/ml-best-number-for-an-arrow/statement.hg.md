Har vector $v$ ke liye wo number $\mu$ dhundo jisse $\mu v$ $Av$ ke sabse paas ho.

`A` ek fixed `n × n` table hai. Number $\mu$ ka **gap** galti ki lambai hai:

$$\text{gap}(\mu) = \|Av - \mu v\| = \sqrt{\sum_{i=0}^{n-1} \left((Av)_i - \mu \cdot v_i\right)^2}$$

**`best_numbers(A, V)` likho.** `A` `n × n` float array hai, zaroori nahi ki apne transpose ke barabar ho. `V` `m × n` float array hai jiski **har row ek vector** hai; entries negative ho sakti hain.

**Lambai `m` ke do arrays return karo:** har vector ke liye sabse chhote gap wala $\mu$, aur wo gaps.

- $\mu$ koi bhi real number ho sakta hai, negative bhi.
- `n` zeros wale vector ke liye har number ka gap 0 hai. Uske liye `0` aur `0` do.
- Ek call me 20000 vectors ho sakte hain, to `m × m` table memory me nahi aayegi.

Pehle kaagaz par best $\mu$ nikaalo: ek vector ke liye gap ka square $\mu$ me ek seedha sa curve hai. Aas paas ka program cases padhta hai aur results print karta hai.
