k-nearest-neighbour vote ke liye best `k` nikaalo: har recorded paudhe ko **baaki** `n - 1` paudhon se test karo.

Paudhe $i$ aur number $k$ ke liye:

1. Baaki paudhon ko paudhe $i$ se Euclidean doori ke kram mein rakho. Do barabar door hon to **chhota row index** pehle.
2. Pehle $k$ apni kind ko ek-ek vote dete hain. Sabse zyada votes wali kind guess hai; votes barabar hon to **sabse chhota kind number** jeetta hai.

$g_k(i)$ guess aur $c_i$ asli kind ho to errors ki ginti hai

$$E_k = \#\{i : g_k(i) \ne c_i\}$$

**`best_crowd(X, kind, C, K)` likho.** `X` `(n, d)` shape ka measurements wala integer array hai, aur `kind` `n` lambai ka integer array, values `0` se `C - 1`. 1 se `K` tak **best `k` return karo**, jiska $E_k$ sabse chhota ho (kai barabar hon to **sabse chhota** `k`), **aur** $E_1, E_2, \ldots, E_K$ wala `K` lambai ka **array**. Inputs mat badalna.

Do paudhon ke measurements bilkul same ho sakte hain. Har `k` ke liye votes shuru se dobara ginna bahut slow hai.
