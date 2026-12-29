`xs` ke har point par polynomial ki slope lautao.

$$f(x) = c_0 + c_1 x + c_2 x^2 + \dots + c_K x^K$$

Exact slope **derivative** hai:

$$\text{slope of } x^k = k \cdot x^{k-1}$$

To $x = 2$ par $x^3$ ki slope $3 \cdot 2^2 = 12$. Aur:

- aage wala number rehta hai: $5x^3$ ki slope $x^3$ ki slope ka 5 guna;
- sum ki slope slopes ka sum hai;
- akele number, jaise $c_0$, ki slope 0.

**`power_slopes(coef, xs)` likho.** `coef` 1-D float array hai jisme `coef[k]` $x^k$ ke aage ka number hai, yaani `coef[0]` akela number. `xs` `m` points ka 1-D float array.

**$f$ ki `m` slopes order me return karo**, list ya array. Inputs ko mat badalna.

`coef` me ek hi number ho to har slope 0. Yahan har $x$ ke liye $x^0$ 1 hai, $x = 0$ par bhi.
