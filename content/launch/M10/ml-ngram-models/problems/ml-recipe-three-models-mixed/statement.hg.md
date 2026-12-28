Ek recipe app ke paas teen models hain jo agla shabd guess karte hain. Pehla koi pichhla shabd nahi dekhta, doosra ek dekhta hai, teesra do. Teesra tez hai par aksar kuch nahi jaanta; pehla hamesha thoda jaanta hai. App inhe **mix** karegi, aur alag rakhi recipes sikhayengi ki kis par kitna bharosa karna hai.

`P` ka shape `(M, 3)` hai: `P[i, j]` wo probability hai jo model `j` ne jagah `i` par sach mein aaye shabd ko di. Ek hi row recipes mein kai baar aa sakti hai, isliye use ek baar rakha hai aur `times[i]` batata hai ki wo kitni baar aayi. Ise $n_i$ kaho.

Weights $w_0, w_1, w_2$ (positive, sum 1) ke saath mix jagah $i$ ko probability $m_i = w_0 P_{i0} + w_1 P_{i1} + w_2 P_{i2}$ deta hai. Jis row mein teeno probabilities 0 hain, wo neeche ke har hisaab se **bahar** hai. Baaki rows par, $N = \sum_i n_i$ ke saath, weights ka score hai

$$S(w) = \exp\left(-\frac{1}{N} \sum_i n_i \ln m_i\right)$$

Seekhne ka ek round purane weights se teeno naye weights banata hai:

$$w_j^{\text{new}} = \frac{1}{N} \sum_i n_i \cdot \frac{w_j P_{ij}}{m_i}$$

**`mix_weights(P, times, start, rounds)` likho.** Weights `start` se shuru karo aur theek `rounds` rounds karo. Do arrays return karo: 3 aakhri weights, aur `rounds + 1` scores: `start` ka, aur phir har round ke baad ka. Agar **har** row bahar hai, to weights `start` hi rehte hain aur saare scores infinity hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
