Class `Spread` theek karo, jo thode numbers me running count, mean aur variance rakhti hai aur do records merge kar sakti hai.

Readings das crore seconds ke paas ho sakti hain. Record sirf **kuch numbers** rakh sakta hai, chahe kitni bhi readings dekhi hon.

- `add(values)`: nayi readings ka 1-D float array note karo (kam se kam ek).
- `absorb(other)`: doosre record ne jo dekha sab le lo, jaise yahin joda ho; `other` nahi badalta.
- `report()`: $n$, mean $\bar{x}$ aur variance ($n$ se divide) return karo. Khaali record `0, 0.0, 0.0` batata hai.

$$\text{variance} = \frac{1}{n} \sum_{i=1}^{n} (x_i - \bar{x})^2$$

Class **tooti** hai:

- 0 se shuru clock par sirf `add` wala record sahi tha, par asli clock par variance 0, negative, ya kai guna bada aaya;
- 200 balls wale record ne 2 wale ko absorb kiya to mean bhi galat;
- naye record ka report program rok deta tha.

**`Spread` theek karo**; wo kya rakhta hai badal sakte ho. Records baar baar ek doosre ko absorb karte hain, to count $10^{15}$ tak ja sakta hai: readings store nahi kar sakte. Aas paas ka program sahi hai.
