Gaon ke mele ki sadak `L` metre lambi hai. Uske shuru me ek paani ka stall tay hai aur ant me dusra. Ab `k − 1` khaane ke stall sadak par lagaye jaate hain, har ek random point par: sadak ka har point barabar likely hai (sirf poore metre nahi), aur stalls ek dusre par depend nahi karte.

Stalls sadak ko `k` gaps me kaat dete hain.

**Probability batao ki koi bhi gap `M` metre se lamba na ho.**

Ye probability hamesha ek fraction `p/q` hoti hai. `p · q⁻¹ mod 998244353` print karo, jahan `q⁻¹` wo number hai jisse `q · q⁻¹ mod 998244353 = 1`. Yahan `L` is prime se chhota hai, to ye hota hai.

Ek fact jo tum use kar sakte ho: agar `d₁, …, d_j ≥ 0` ka jod `D < L` hai, to chune hue `j` gaps ke **har ek** apne `d` se lambe hone ki probability `((L − D)/L)^(k−1)` hai.

Function `noLongGap(k, L, M)` likho (Python aur C me: `no_long_gap`) jo value lautaye.
