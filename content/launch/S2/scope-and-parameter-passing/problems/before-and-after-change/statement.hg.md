Tumhe `n` students ke **points** milte hain, left se `1` se `n` tak numbered, aur phir `q` changes. Points **negative** ho sakte hain. Change `l r x` ka matlab: **position `l` se `r` tak, dono shaamil, har student ko `x` points milte hain.** Negative `x` penalty hai.

Aakhri change ke baad **har student ke final points order me, phir sabse chhoti aur sabse badi value print karo.**

Do functions likho:

- `addRange(a, l, r, x)` ko **caller ki list** `a` **badalni** hai: positions `l..r` par `x` jodo. Ye kuch nahi lautata. C++ me: `void addRange(vector<long long>& a, int l, int r, long long x)`; Java me: `static void addRange(long[] a, int l, int r, long x)`.
- `minAndMax(a)` **do jawab** wapas deta hai. C++ me: `void minAndMax(const vector<long long>& a, long long& lo, long long& hi)`; Java me: `static long[] minAndMax(long[] a)` `{lo, hi}` lautata hai; Python me: `min_and_max(a)` pair `lo, hi` lautata hai.

Aas-paas ka program input padhta hai, har badlaav ke liye `addRange` ek baar bulata hai, `minAndMax` ek baar bulata hai aur jawab print karta hai. Positions 1-based hain. `n` aur `q` zyada se zyada 2000 hain, isliye badlaav ki har position par ek-ek karke `x` jodna theek hai. Points 2^31 − 1 se upar ja sakte hain, isliye 64-bit types use karo.
