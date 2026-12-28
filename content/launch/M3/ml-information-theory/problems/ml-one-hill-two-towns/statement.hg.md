Ek radio station ke listeners ek lambi sadak par `K` towns mein rehte hain. Town $k$ mein $g_k$ listeners hain, jo uske centre $c_k$ ke aas paas spread $r_k$ (standard deviation, km mein) ke saath phaile hain. $w_k = g_k / \sum_j g_j$ aur bell curve

$$N(x; m, s) = \frac{1}{s \sqrt{2 \pi}} \exp\left( -\frac{(x - m)^2}{2 s^2} \right)$$

ke saath jagah $x$ par listeners ki density $p(x) = \sum_k w_k \cdot N(x; c_k, r_k)$ hai. Isme kai ubhaar ho sakte hain. Station sabko **ek** hi bell curve $q(x) = N(x; m, s)$ se batana chahta hai, aur $q$ kitna bura fit hai ye kehne ke do tareeke hain, dono natural logarithm ke saath:

$$A(m, s) = \int p(x) \cdot \log \frac{p(x)}{q(x)} \, dx$$

$$B(m, s) = \int q(x) \cdot \log \frac{q(x)}{p(x)} \, dx$$

1. Wo $m$ aur $s > 0$ dhoondho jinse $A$ **saare** real numbers mein sabse chhota ho. Kaagaz par formula nikalo; search ki zaroorat nahi.
2. $B$ ke liye aisa formula nahi hai. `C` tayyar curves $(m_j, s_j)$ diye hain; sabse chhote $B$ wala dhoondho. Sabka number ek hi aaye, isliye integral ki jagah 1201 jagahon par sum lo: $z_i = -6 + i / 100$, $i = 0, \dots, 1200$ ke liye, weights $v_i$ jo $\exp(-z_i^2 / 2)$ ke anupaat mein hain aur jinka jod 1 hai, aur $x_i = m + s \cdot z_i$:

$$B(m, s) \approx \sum_i v_i \cdot \log \frac{q(x_i)}{p(x_i)}$$

**`fit_hill(people, centre, spread, m, s)` likho.** Pehle teen `K` lambai ke 1-D float arrays hain, aakhri do `C` lambai ke. `best_m, best_s, j, gap` return karo: part 1 ka jawab, phir sabse achhe tayyar curve ka index (0 se) aur uska $B$. Agar kai curves sabse chhote $B$ se `0.000000001` ke andar hon, to sabse chhota index lo. Starter mein `Z` aur `V` diye hain, yaani $z_i$ aur $v_i$ ki values.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
