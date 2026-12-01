**C++:**

- Global array ek baar zero hota hai. Har test me poore global array ka `memset` TLE hai; sirf n tak reset karo: `fill(a, a + n + 1, 0)`.
- `memset` bytes set karta hai: ye sirf 0 aur -1 ke liye safe hai.
- Test loop ke andar `vector<int> cnt(n + 1)` O(n) cost par saaf shuru hota hai.
- `endl` nahi, `"\n"` use karo; `endl` har baar flush karta hai. Flush sirf interactive problems me.

**Java:**

- Har test `new int[n + 1]` theek hai: total n ka jod hai. 10^4 tests me har baar bahut bada `new int[1000001]` TLE ya MLE hai.
- `static` array ko sirf n tak reset karo: `Arrays.fill(a, 0, n + 1, 0)`.
- Output `StringBuilder` me jama karke ek baar chhapo; interactive problems me har query ke baad `flush()` bulao.
- Tests ke paar jeene wale `HashMap` ko `clear()` karo, ya har test me naya banao.
