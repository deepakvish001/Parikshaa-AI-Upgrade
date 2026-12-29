Ek sadak `L` metre lambi hai, dono siron par ek stall tay hai. `k − 1` aur stalls random points par lagte hain: sadak ka har point barabar likely (sirf poore metre nahi), independent. Wo sadak ko `k` gaps me kaatte hain.

**Probability batao ki koi bhi gap `M` metre se lamba na ho.**

Ye hamesha fraction `p/q` hoti hai. `p · q⁻¹ mod 998244353` print karo, jahan `q⁻¹` wo number hai jisse `q · q⁻¹ mod 998244353 = 1`. `L` is prime se chhota hai, to ye hota hai.

Ek fact jo use kar sakte ho: agar `d₁, …, d_j ≥ 0` ka jod `D < L` hai, to chune hue `j` gaps me **har ek** ke apne `d` se lambe hone ki probability `((L − D)/L)^(k−1)` hai.

Function `noLongGap(k, L, M)` likho (Python aur C me: `no_long_gap`) jo value lautaye.
