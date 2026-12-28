**Interviewer:** "Iske liye tumhare paas lagbhag bees minute hain. Ek campus mein `k` chai ke thele aur `n` bench hain, sab poore metre wali jagah par. Maine ek program likha jo thelon ko benches ke paas laata hai. Wo bina error ke chalta hai, par jawab galat hain. Wajah dhoondho aur use theek karo."

Ek round ko **ye karna chahiye**, isi kram mein:

1. Har bench apna sabse paas wala thela chunti hai. Jin squared distances mein farq `1e-9` ya usse kam ho wo barabar maani jaati hain, aur tab chhota thela number jeetta hai. Taiyaar function `nearest` yahi karta hai aur sahi hai.
2. Har thela un benches ki mean jagah par jaata hai jinhone use **isi round mein** chuna. Jise kisi ne nahi chuna wo thela wahin rehta hai.
3. **Spread** likh lo: saari benches par, bench se uske chune hue thele ki nayi jagah tak ki squared distance ka mean.

$$\text{spread} = \frac{1}{n}\sum_{i=1}^{n} \|x_i - c_{a_i}\|^2$$

Yahan $x_i$ bench $i$ hai, $a_i$ uska chuna hua thela hai aur $c_{a_i}$ us thele ki jagah hai.

"Spread ek round se agle round mein kabhi badh nahi sakta. Mere program mein kabhi kabhi badhta hai. Galti ek se zyada hai."

**`settle_carts(points, start, rounds)` ko theek karo.** `points` ka shape `(n, d)` hai, `start` ka shape `(k, d)` hai, aur dono mein poore numbers hain. Aakhri round ki pasand, thelon ki aakhri jagah, aur `rounds` spreads ki list return karo. Inputs ko mat badalna.

Starter mein poora toota hua program hai.
