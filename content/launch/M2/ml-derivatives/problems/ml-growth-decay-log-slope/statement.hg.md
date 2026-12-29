`n` exponential, logarithm aur power terms ke sum ki `x` par slope lautao.

$e \approx 2.71828$, aur $\ln$ **natural log** hai (`np.log` or `math.log`). $x > 0$ par slopes (**derivatives**):

- $e^{bx}$ ki slope $b \cdot e^{bx}$;
- $\ln x$ ki slope $1 / x$;
- $x^b$ ki slope $b \cdot x^{b-1}$, $b$ fraction ya 0 se kam ho tab bhi.

Aage wala number aage hi rehta hai, akele number ki slope 0, aur sum ki slope slopes ka sum.

Term `i` ka ek kind aur numbers `a[i]`, `b[i]` hain:

- `exp` yaani $a \cdot e^{bx}$;
- `log` yaani $a \cdot \ln(b x)$, $b$ hamesha 0 se upar;
- `pow` yaani $a \cdot x^b$.

**`slope_of_sum(kinds, a, b, x)` likho.** `kinds` `"exp"`, `"log"`, `"pow"` words ka 1-D NumPy array hai; `a` aur `b` same lambai ke 1-D float arrays; `x` 0 se upar ka float.

**Ek number return karo: `x` par poore sum ki slope.** Inputs ko mat badalna.
