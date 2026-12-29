`settle_carts(points, start, rounds)` theek karo, k-means loop jo chai ki carts ko benches ke paas le jaata hai. Bina error chalta hai par jawab galat: spread kabhi-kabhi rounds ke beech badhta hai, jo kabhi nahi hona chahiye. Ek se zyada galti hai.

**Ek round, is order mein:**

1. Har bench sabse paas wali cart chunti hai. `1e-9` ke andar squared distances barabar; chhota cart number jeetta hai. Ready function `nearest` yahi karta hai aur sahi hai.
2. Har cart un benches ke mean par jaati hai jinhone **is round mein** use chuna. Jise kisi ne na chuna wo wahin.
3. **Spread** note karo:

$$\text{spread} = \frac{1}{n}\sum_{i=1}^{n} \|x_i - c_{a_i}\|^2$$

$x_i$ bench $i$ hai, $a_i$ uski pick, $c_{a_i}$ us cart ki nayi jagah.

`points` `(n, d)` aur `start` `(k, d)` mein whole numbers. **Aakhri round ki picks, carts ki final jagah, aur `rounds` spreads ki list return karo.** Inputs ko mat badalna.
