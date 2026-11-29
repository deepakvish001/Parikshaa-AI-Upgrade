Ms. Iyer ki physics lab me har group ek steel rod ki lambai naapta hai aur uska **error** likhta hai: reading asli lambai se kitni door hai, micrometres me. Error **positive** (zyada lamba), **negative** (chhota) ya **0** ho sakta hai.

Lab report ke liye unhe har error ka **square** chahiye. Par asli errors register me **bina badle** rehne chahiye, kyunki agli class unhe phir se jaanchti hai.

**Errors print karo, phir unke squares, phir errors ek baar aur.** Teesri line saabit karti hai ki asli list ko chhua nahi gaya.

Function `squaredCopy(a)` likho. Ise list `a` milti hai aur ye usi size ki **nayi list lautata** hai, jiske box `i` me `a[i] * a[i]` ho. Ise `a` ko **badalna nahi** hai:

- C++: `vector<long long> squaredCopy(const vector<long long>& a)`;
- Java: `static long[] squaredCopy(long[] a)`. Yaad rakho ki `a` caller ka array hai, isliye `a[i] = ...` use badal dega;
- Python: `squared_copy(a)`.

Aas-paas ka program teeno lines single spaces ke saath print karta hai. Square 10^10 jitna bada ho sakta hai, isliye use 64-bit type chahiye.
