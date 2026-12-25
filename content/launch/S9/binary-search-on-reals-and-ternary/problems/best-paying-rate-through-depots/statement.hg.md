Ek courier ek tay road par `n` depots ke paas se guzarta hai, jinka number kram me `1` se `n` hai. Depot `i` par rukne se `pay[i]` rupees milte hain aur `minutes[i]` minute lagte hain. Sirf rukne ka time gina jaata hai.

Run ko **depot 1 aur depot `n` par rukna hi hai**. Depot `i` par rukne ke baad agla halt depots `i + 1` se `i + hop` me se kisi par hona chahiye, kyunki van ko itni baar charge karna padta hai.

Run ka **rate** uska total pay bata total minutes hai. **Kisi bhi allowed run ka sabse bada rate batao.**

Function `bestRate(pay, minutes, hop)` likho (Python aur C me: `best_rate`) jo ye lautaye.
