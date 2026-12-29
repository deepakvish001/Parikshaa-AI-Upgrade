Har setting `x` ke liye value, subgradients ki range, aur `x` function ko minimise karta hai ya nahi, batao.

Gate $x$ par set hai (0 aam setting). Gaon $k$ ki pareshani $a_k x + b_k$ hai, aur hume sabse buri chahiye:

$$f(x) = \max_k \, (a_k x + b_k)$$

Konon se door $f$ ki ek slope hai, sabse upar wali line ka $a_k$. Kone par ek **range** hai: har wo slope $g$ jiske liye $(x, f(x))$ se guzarti line **har jagah** $f$ par ya neeche rahe. Aisa har $g$ **subgradient** hai.

**`gate_report(a, b, x)` likho.** `a`, `b` lambai `m` ke float arrays, har gaon ka ek. `x` lambai `q` ka float array.

**Lambai `q` ke chaar arrays return karo:**

1. $f(x)$;
2. $x$ par range ki sabse chhoti slope;
3. $x$ par range ki sabse badi slope;
4. `True` agar minus infinity se infinity tak kisi setting par sabse buri pareshani kam nahi, warna `False`.

Saare inputs me zyada se zyada 2 decimals hain, to ek setting par do alag pareshaniyan kam se kam `0.0001` alag hoti hain. `0.000001` se kam farak wali **barabar** maano (rounding). Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
