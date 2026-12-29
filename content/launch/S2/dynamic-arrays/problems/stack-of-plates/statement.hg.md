Numbered plates ka ek stack chalao. Plate hamesha **upar** rakhi jaati hai aur **upar se** hi uthti hai. Tumhe order me `q` operations milte hain:

- `push x`: plate `x` stack ke upar rakhi jaati hai.
- `pop`: upar wali plate uthayi jaati hai. Uska number print karo. Agar stack khaali ho, to `EMPTY` print karo.
- `top`: upar wali plate ka number print karo, use uthaye bina. Agar stack khaali ho, to `EMPTY` print karo.
- `size`: print karo ki abhi stack me kitni plates hain.

**Har `pop`, `top` aur `size` ke liye kram se ek line print karo.**

Stack ko `vector<long long>` (C++) ya `ArrayList<Long>` (Java) me rakho, jahan **top list ke ant me** ho. Teen functions likho: `pushPlate(s, x)`, `popPlate(s)` aur `topPlate(s)`. `popPlate` aur `topPlate` print karne wala text lautate hain: plate number, ya `EMPTY`. Baaki program operations padhta hai, `size` sambhaalta hai aur lines print karta hai. Khaali stack se kabhi plate mat uthao: pehle check karo.
