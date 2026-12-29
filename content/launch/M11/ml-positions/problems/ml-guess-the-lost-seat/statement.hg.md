Rotary turn ke baad har vector ki khoyi seat (position) dhoondo, turn se pehle wale vector aur baad ki shor wali copy se.

Seat $p$ wale vector ko **ghumaya** jaata hai: channels $2j$ aur $2j+1$ saath saath angle $\theta = p \cdot w_j$ se ghumte hain, speed $w_j = \text{base}^{-2j/d}$:

$$(a, b) \rightarrow (a\cos\theta - b\sin\theta,\ a\sin\theta + b\cos\theta)$$

Har passenger ke liye pehle wala vector (`x`) aur ghumne ke baad ki thodi **shor wali** copy (`y`) hai. Seats 0 se `P - 1` tak hain, aur do passengers ki seat same ho sakti hai. Seat $p$ ka **miss**, seat $p$ tak ghumaye vector aur shor wali copy ke beech squared distance hai:

$$\text{miss}(p) = \|\text{turn}(x, p) - y\|^2$$

**`find_seats(x, y, P, base)` likho.** `x` aur `y` `(n, d)` shape ke float64 arrays hain, `d` even hai. `(n,)` shape ke do arrays return karo:

1. `seat`: 0 se `P - 1` me sabse chhote miss wali seat, integers me. Kai seats ka miss same ho to **sabse chhoti** seat lo;
2. `miss`: wahi sabse chhota miss.

Paas paas ke ties ki chinta mat karo: ya to har seat ka miss bilkul same hai (ye tab hota hai jab `x` ya `y` saare zeros ho), ya best miss baaki har ek se kam se kam `0.0001` chhota hai.

Passenger aur seat ke 4 million tak pairs hain, isliye har pair ke liye `d` numbers store mat karo. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur seats aur misses print karta hai.
