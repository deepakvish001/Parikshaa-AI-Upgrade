Machine learning ka lagbhag har formula teen tarah ke tukdon se banta hai: growth ya decay $e^{bx}$, logarithm $\ln x$, aur powers $x^b$. Yahan $e \approx 2.71828$ hai, aur $\ln$ **natural log** hai: $\ln x$ wo power hai jo $e$ par lagane se $x$ banta hai. Python mein ye `np.log` ya `math.log` hai.

Point $x > 0$ par har tukde ka exact slope (yaani **derivative**) pata hai:

- $e^{bx}$ ka slope $b \cdot e^{bx}$ hai;
- $\ln x$ ka slope $1 / x$ hai;
- $x^b$ ka slope $b \cdot x^{b-1}$ hai, tab bhi jab $b$ fraction ho ya 0 se neeche ho.

Aage wala number aage hi rehta hai, akele number ka slope 0 hai, aur sum ka slope slopes ka sum hai.

Ab ek formula `n` terms ka sum hai. Term `i` ka ek kind hai aur do numbers `a[i]` aur `b[i]`:

- kind `exp` matlab $a \cdot e^{bx}$;
- kind `log` matlab $a \cdot \ln(b x)$, jahan $b$ hamesha 0 se bada hai;
- kind `pow` matlab $a \cdot x^b$.

**`slope_of_sum(kinds, a, b, x)` likho.** `kinds` words `"exp"`, `"log"` aur `"pow"` ka 1-D NumPy array hai, `a` aur `b` usi length ke 1-D float arrays hain, aur `x` 0 se bada ek float hai. Ek number return karo: `x` par poore sum ka slope. Inputs ko mat badalna.
