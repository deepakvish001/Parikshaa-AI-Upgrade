Har sigmoid neuron ke liye nikaalo ki kitne hisse rows par wo atka hai, aur sabse zyada atakne wala neuron batao.

Har row aur neuron ke liye score $z$ se 0 aur 1 ke beech output $s$ aata hai:

$$s = \frac{1}{1 + e^{-z}}$$

Yahan $e$ 2.71828… hai, aur `np.exp(a)` $e^{a}$ deta hai. Sigmoid ka **slope** (score ke saath output kitni tezi se badalta hai) hai

$$\text{slope} = s \cdot (1 - s)$$

Slope 0 ke paas ho to neuron mushkil se seekh paata hai (**saturation**).

**`stuck_share(Z, limit)` likho.** `Z` `(n, k)` shape ka float array hai: har input ki ek row, `k` neurons mein se har ek ka column, jisme scores $z$ hain. Neuron us row par **atka** hai jab wahan uska slope `limit` se **kam** ho.

**Return karo** `(k,)` shape ka array jisme har neuron ke atke rows ka hissa (0 se 1) ho, aur sabse bade hisse wale neuron ka number. Neurons 0 se number hote hain. Tie ho to sabse chhota number do.
