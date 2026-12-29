Standby plan me gaps ki expected ginti nikaalo.

Plan me din `1 … D` hain. Pilot `i` `l_i` se `r_i` tak ke saare dino ke liye booked hai. `p_i` percent chance se pilot beemar hota hai aur **poori** booking miss karta hai. Pilots ek doosre se independent beemar hote hain.

Din **uncovered** hai agar us par koi theek pilot booked na ho. Bina booking wala din bhi uncovered hai. **Gap** lagaatar uncovered dino ka sabse lamba hissa hai.

**Gaps ki expected ginti modulo `998244353` lautao:** expected value `P/Q` ko `P · Q^(-1)` modulo us prime ke roop me do.

Function `expectedStretches(days, pilots)` likho (Python aur C me: `expected_stretches`).
