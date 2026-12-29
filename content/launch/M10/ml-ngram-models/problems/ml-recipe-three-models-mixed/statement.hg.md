Alag rakhe recipes se wo weights seekho jo teen agle-shabd models ko mix karte hain. Pehla model koi pichhla shabd nahi dekhta, doosra ek dekhta hai, teesra do.

- `P`, shape `(M, 3)`: `P[i, j]` wo probability hai jo model `j` ne jagah `i` par sach me aaye shabd ko di.
- `times`: ek hi row kai baar aa sakti hai, isliye wo ek baar rakhi hai aur `times[i]` batata hai ki kitni baar aayi. Ise $n_i$ kaho.
- `start`: shuruaat ke 3 weights. `rounds`: kitne rounds karne hain.

Weights $w_0, w_1, w_2$ (positive, sum 1) ke saath mix jagah $i$ ko probability $m_i = w_0 P_{i0} + w_1 P_{i1} + w_2 P_{i2}$ deta hai. Jis row me teeno probability 0 hain, wo neeche ke har hisaab se **bahar** hai. Baaki rows par, $N = \sum_i n_i$ ke saath, weights ka score hai

$$S(w) = \exp\left(-\frac{1}{N} \sum_i n_i \ln m_i\right)$$

Ek round teeno naye weights purane weights se banata hai:

$$w_j^{\text{new}} = \frac{1}{N} \sum_i n_i \cdot \frac{w_j P_{ij}}{m_i}$$

**`mix_weights(P, times, start, rounds)` likho.** `start` se shuru karo aur theek `rounds` rounds chalao. Do arrays return karo: 3 aakhri weights, aur `rounds + 1` scores: `start` ka, phir har round ke baad ka. Agar **har** row bahar hai, to weights `start` hi rehte hain aur saare scores infinity hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
