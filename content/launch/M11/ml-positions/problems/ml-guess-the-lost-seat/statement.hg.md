Ek train mein har passenger ka ek vector hai. Passenger seat $p$ par baithta hai to vector **ghum jaata** hai: channels $2j$ aur $2j+1$ saath mein angle $\theta = p \cdot w_j$ se ghumte hain, jahan speed $w_j = \text{base}^{-2j/d}$ hai:

$$(a, b) \rightarrow (a\cos\theta - b\sin\theta,\ a\sin\theta + b\cos\theta)$$

Seat ki list kho gayi hai. Har passenger ke liye hamare paas pehle wala vector (`x`) hai aur ghumne ke baad ki ek halki si **noisy** copy (`y`). Seats 0 se `P - 1` tak hain, aur do passengers ki seat ek hi ho sakti hai.

Passenger ke liye seat $p$ ka **miss** hai seat $p$ tak ghume vector aur noisy copy ke beech ki squared distance:

$$\text{miss}(p) = \|\text{turn}(x, p) - y\|^2$$

**`find_seats(x, y, P, base)` likho.** `x` aur `y` float64 arrays hain, shape `(n, d)`, aur `d` even hai. Shape `(n,)` ke do arrays return karo:

1. `seat`: 0 se `P - 1` tak ki wo seat jiska miss sabse kam hai, integers mein. Kai seats ka miss barabar ho to **sabse chhoti** seat lo;
2. `miss`: wahi sabse kam miss.

Lagbhag barabari ki chinta mat karo: ya to har seat ka miss bilkul barabar hai (aisa tab hota hai jab `x` ya `y` poora zero ho), ya sabse kam miss baaki sabse kam se kam `0.0001` chhota hai.

Passenger aur seat ke 4 million tak pairs ho sakte hain, isliye har pair ke liye `d` numbers mat rakhna. Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur seats aur misses print karta hai.
