Batao ki `A` se multiply karne par $v$ apni hi line par rehta hai ya nahi, aur factor do.

$$(Av)_i = \sum_{j=0}^{n-1} A_{ij} \cdot v_j$$

Vector (teer) apni line par rehta hai agar ek number $\lambda$ ho jisse

$$Av = \lambda v$$

**`keeps_line(A, v)` likho.** `A` `n × n` integer array hai aur `v` lambai `n` ka integer array. Samples me `n` = 2 hai, par sawaal kisi bhi `n` ke liye wahi hai.

- $v$ apni line par rahe to **`True` aur $\lambda$ return karo**. Wo negative ho sakta hai, ya 0 jab teer sikud kar khatam ho jaaye.
- Warna **`False` aur `0` return karo**.
- Zeros wale vector ki koi line nahi: jawab `False` aur `0`.

Saare numbers poore hain. Jab teer line chhodta hai to koi $\lambda$ paas bhi nahi aata: kisi jagah $Av$ aur $\lambda v$ me kam se kam `0.0005` ka farak hota hai.

Aas paas ka program cases padhta hai aur results print karta hai.
