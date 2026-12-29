Agle `n` dino ka bhaav pata hai: din `j` par ek lot `price[j]` rupaye me bikta hai. **Har** din ek naya lot aata hai, aur har lot ka hisaab alag hota hai.

Lot rakhne ka kiraya sirf mehenga hota jaata hai: pehli raat `fee[1]`, doosri `fee[2]`, aur aise hi, jahan `fee[1] ≤ fee[2] ≤ ... ≤ fee[n-1]`. Yaani din `i` par aaya lot din `j ≥ i` par bike to kamai `price[j] - (fee[1] + ... + fee[j-i])` hai.

**Har arrival day `i` ke liye wo selling day `j` batao jisme kamai sabse zyada ho.** Agar kai dino ki kamai barabar ho, to sabse pehla din lo. Har lot din `n` tak bikna zaroori hai.

Function `bestDays(n, price, fee)` likho (Python aur C me: `best_days`) jo ye `n` din lautaye.
