Ek curve $x$ ki powers ke sum ki tarah likha hai, har power ke aage ek number hai:

$$f(x) = c_0 + c_1 x + c_2 x^2 + \dots + c_K x^K$$

Kisi point par curve ke exact slope ko uska **derivative** kehte hain. Ek power ke liye iska chhota sa rule hai: power neeche aakar aage multiply hoti hai, aur nayi power ek kam ho jaati hai.

$$\text{slope of } x^k = k \cdot x^{k-1}$$

Isliye $x^3$ ka slope $x = 2$ par $3 \cdot 2^2 = 12$ hai. Teen baatein aur kaafi hain:

- Aage wala number waisa hi rehta hai: $5x^3$ ka slope $x^3$ ke slope ka 5 guna hai.
- Sum ka slope, slopes ka sum hota hai.
- Akela number, jaise $c_0$, kabhi nahi badalta, isliye uska slope 0 hai.

**`power_slopes(coef, xs)` likho.** `coef` 1-D float array hai jisme `coef[k]` $x^k$ ke aage ka number hai, yaani `coef[0]` akela number hai. `xs` `m` points ka 1-D float array hai. $f$ ke `m` slopes return karo, har point ke liye ek, usi kram mein. List ya array, dono chalenge. Inputs ko mat badalna.

Agar `coef` mein ek hi number ho, to curve sapaat hai aur har slope 0 hai. Yahan $x^0$ har $x$ ke liye 1 hai, $x = 0$ ke liye bhi.
