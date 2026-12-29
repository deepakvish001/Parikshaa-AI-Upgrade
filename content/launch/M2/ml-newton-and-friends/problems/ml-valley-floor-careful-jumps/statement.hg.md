Safeguarded Newton jumps se quartic function ka neeche ka point dhundo.

$$f(x) = \frac{1}{2} x^\top A x - b \cdot x + \frac{1}{4} \sum_{j=1}^{d} c_j x_j^4$$

$A$ symmetric hai aur har $c_j > 0$, to aakhir me har disha me zameen upar jaati hai. $x$ par gradient $g$ aur Hessian $H$ lekar repeat karo:

1. $\|g\| \le$ `tol` ho, ya `most` jumps ho chuke, to ruko.
2. $e$ $H$ ka sabse chhota eigenvalue hai. $e < \text{floor}$ ho to har diagonal entry me $\text{floor} - e$ jodo, taaki sabse chhota `floor` bane; ye **shifted** jump hai. Warna $H$ wahi.
3. $H s = -g$ solve karo.
4. $t = 1$ se shuru. Jab tak $f(x + t s) > f(x) + \text{share} \cdot t \cdot (g \cdot s)$, $t$ aadha karo. Har baar ek **halving**.
5. $x + t s$ par jao: ek jump.

**`find_floor(A, b, c, x0, floor, share, tol, most)` likho.** `A` `(d, d)`; `b`, `c`, `x0` `(d,)`; baaki numbers.

**Chaar cheezein return karo:** aakhri $x$, `(d,)`, jumps ki ginti, saare jumps ki halvings milakar, aur shifted jumps ki ginti. Inputs ko mat badalna.

Jis start par saari slopes 0 hain wahan turant ruko, chahe pahadi ki choti ho. Aas paas ka program cases padhta hai aur results print karta hai.
