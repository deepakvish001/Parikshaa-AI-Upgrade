Har reading `y` ke liye shrinking interval ke andar Newton steps se $p(x) = y$ solve karo.

$$p(x) = c_0 + c_1 x + c_2 x^2 + \dots + c_m x^m$$

`y` $p(\text{lo})$ aur $p(\text{hi})$ ke strictly beech hai; beech me curve upar neeche ho sakta hai. Har search ka apna interval (shuru `lo` se `hi`) aur apna point $x$ (shuru `x0`). Theek `steps` baar karo:

1. Miss $e = p(x) - y$. $|e| \le 10^{-8}$ ho to ye search khatam; uska $x$ phir kabhi nahi badalta.
2. Interval chhota karo: $e$ ka sign lower end ke miss jaisa ho to $x$ naya lower end, warna naya upper end.
3. Tangent deta hai $x - e / p'(x)$. $p'(x) \ne 0$ ho aur ye naye interval ke andar ho (ends gine jaate hain) to wahan jao. Warna beech me jao: ek **halving**.

**`depths_for(c, y, lo, hi, x0, steps)` likho.** `c` ki shape `(m + 1,)`, $c_0$ pehle; `y` `(n,)`; baaki numbers.

**Shape `(n,)` ke do arrays return karo:** aakhri step ke baad ke points aur har search ki halvings. Inputs ko mat badalna. Koshish karo ki NumPy se saari searches saath chalein, readings par loop ke bina. Aas paas ka program cases padhta hai aur results print karta hai.
