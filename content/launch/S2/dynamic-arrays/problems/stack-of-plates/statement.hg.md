Dehradun ke hostel mess me saaf plates ek oonche stack me rakhi jaati hain. Har plate ki peeth par ek number likha hai. Helper dhuli plate stack ke **upar** rakhta hai, aur student hamesha **upar se** plate uthata hai.

Tumhe `q` operations milte hain, kram me:

- `push x`: plate `x` stack ke upar rakhi jaati hai.
- `pop`: upar wali plate uthayi jaati hai. Uska number print karo. Agar stack khaali ho, to `EMPTY` print karo.
- `top`: upar wali plate ka number print karo, use uthaye bina. Agar stack khaali ho, to `EMPTY` print karo.
- `size`: print karo ki abhi stack me kitni plates hain.

**Har `pop`, `top` aur `size` ke liye kram se ek line print karo.**

Stack ko `vector<long long>` (C++) ya `ArrayList<Long>` (Java) me rakho, jahan **top list ke ant me** ho. Teen functions likho: `pushPlate(s, x)`, `popPlate(s)` aur `topPlate(s)`. `popPlate` aur `topPlate` print karne wala text lautate hain: plate number, ya `EMPTY`. Baaki program operations padhta hai, `size` sambhaalta hai aur lines print karta hai. Khaali stack se kabhi plate mat uthao: pehle check karo.
