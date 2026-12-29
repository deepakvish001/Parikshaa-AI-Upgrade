Tumhe errors ki list milti hai, har ek **positive**, **negative** ya **0** ho sakta hai. **Pehle errors, phir unke squares, phir errors dobara print karo.** Original list **bilkul na badle**, teesri line yahi saabit karti hai.

Function `squaredCopy(a)` likho. Ise list `a` milti hai aur ye usi size ki **nayi list lautata** hai, jiske box `i` me `a[i] * a[i]` ho. Ise `a` ko **badalna nahi** hai:

- C++: `vector<long long> squaredCopy(const vector<long long>& a)`;
- Java: `static long[] squaredCopy(long[] a)`. Yaad rakho ki `a` caller ka array hai, isliye `a[i] = ...` use badal dega;
- Python: `squared_copy(a)`.

Aas-paas ka program teeno lines single spaces ke saath print karta hai. Square 10^10 jitna bada ho sakta hai, isliye use 64-bit type chahiye.
