Harpreet ki mithai ki dukaan apne dabbe `k` sigmoid neurons se jaanchti hai. Har dabbe ke liye har neuron ek score $z$ banata hai aur phir 0 aur 1 ke beech ek output $s$:

$$s = \frac{1}{1 + e^{-z}}$$

Yahan $e$ ek tay number 2.71828… hai, aur `np.exp(a)` se $e^{a}$ milta hai.

Kisi score par sigmoid ka **slope** batata hai ki score thoda badle to output kitni tezi se badalta hai. Wo sirf output se mil jaata hai:

$$\text{slope} = s \cdot (1 - s)$$

Slope 0 ke paas ho to neuron atka hua hai: score ko achha dhakka dene par bhi output mushkil se badalta hai, isliye wo mushkil se seekh paata hai. Ise **saturation** kehte hain. Harpreet ke paas ek run ka log hai aur use jaanna hai ki kaunse neurons atke hain.

**`stuck_share(Z, limit)` likho.** `Z` shape `(n, k)` ka float array hai: har dabbe ki ek row, har neuron ka ek column, aur numbers scores $z$ hain. Neuron kisi dabbe par **atka** hai jab wahan uska slope `limit` se **kam** ho. Do cheezein return karo: shape `(k,)` ka array jisme har neuron ke liye un dabbon ka hissa ho jin par wo atka hai, 0 se 1 tak, aur sabse bade hisse wale neuron ka number. Neurons ki ginti 0 se hai. Agar kai ka hissa sabse bada ho, to sabse chhota number return karo.

Function ke aas paas ka program cases padhta hai aur results print karta hai.
