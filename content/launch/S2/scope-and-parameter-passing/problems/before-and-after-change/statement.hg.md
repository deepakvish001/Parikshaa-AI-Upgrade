Vidya Niketan School me Sports Day hai. `n` students ek line me khade hain, baayen se `1` se `n` tak numbered, aur har student ke paas pehle se kuch **points** hain. Points **negative** ho sakte hain, kyunki judges foul par points kaat lete hain.

Din bhar judges `q` badlaav announce karte hain. Badlaav `l r x` ka matlab: **position `l` se position `r` tak ke har student ko, dono siron samet, `x` points milte hain.** Negative `x` ek penalty hai.

Aakhri badlaav ke baad scoreboard do cheezein dikhata hai:

- **har student ke points**, line ke kram me;
- line me **sabse chhote** aur **sabse bade** points.

**Aakhri points print karo, phir sabse chhoti aur sabse badi value.**

Do functions likho:

- `addRange(a, l, r, x)` ko **caller ki list** `a` **badalni** hai: positions `l..r` par `x` jodo. Ye kuch nahi lautata. C++ me: `void addRange(vector<long long>& a, int l, int r, long long x)`; Java me: `static void addRange(long[] a, int l, int r, long x)`.
- `minAndMax(a)` **do jawab** wapas deta hai. C++ me: `void minAndMax(const vector<long long>& a, long long& lo, long long& hi)`; Java me: `static long[] minAndMax(long[] a)` `{lo, hi}` lautata hai; Python me: `min_and_max(a)` pair `lo, hi` lautata hai.

Aas-paas ka program input padhta hai, har badlaav ke liye `addRange` ek baar bulata hai, `minAndMax` ek baar bulata hai aur jawab print karta hai. Positions 1-based hain. `n` aur `q` zyada se zyada 2000 hain, isliye badlaav ki har position par ek-ek karke `x` jodna theek hai. Points 2^31 − 1 se upar ja sakte hain, isliye 64-bit types use karo.
