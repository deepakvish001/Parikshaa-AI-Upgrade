Ek tailor elastic kapde ko ek jagah pin karta hai aur pin se ek teer banata hai. Phir kapda kheencha jaata hai. Ye khichaav ek table `A` hai: teer $v$ badal kar teer $Av$ ban jaata hai, jahan

$$(Av)_i = \sum_{j=0}^{n-1} A_{ij} \cdot v_j$$

Zyadatar teer ghoom jaate hain. Kuch apni hi line par rehte hain: wo sirf lambe ya chhote hote hain, ya ulti taraf dekhne lagte hain. Aise teer ke liye ek number $\lambda$ (bolo "lambda") hota hai jisse

$$Av = \lambda v$$

**`keeps_line(A, v)` likho.** `A` ek `n × n` integer array hai aur `v` length `n` ka integer array. Kapde par `n` 2 hota hai, par sawaal har `n` ke liye yahi hai.

- Agar teer apni line par rehta hai, to `True` aur number $\lambda$ return karo. Wo negative ho sakta hai, ya 0 jab teer sikud kar khatam ho jaaye.
- Agar nahi, to `False` aur `0` return karo.
- Zeros wale teer ki koi line nahi hoti, isliye uska jawab `False` aur `0` hai.

Saare numbers whole hain. Jab teer line chhodta hai, to koi $\lambda$ paas nahi aata: kisi na kisi jagah $Av$ aur $\lambda v$ mein kam se kam `0.0005` ka farq hota hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
