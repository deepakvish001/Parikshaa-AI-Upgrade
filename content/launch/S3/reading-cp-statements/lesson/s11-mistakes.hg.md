**Galat-fehmi: "har test me poora array memset karna theek hai; memset tez hai."**

`memset` har byte par tez hai, par har byte chhoota zaroor hai. `int cnt[1000000]` 4·10^6 bytes hai; 10^4 tests me har baar ise saaf karna 4·10^10 bytes likhna hai, kai second ka kaam, jabki tests me milkar sirf 2·10^5 numbers hain. Aapka kaam n ke jod ke hisaab se chale, t × array size se nahi. Fix 1 line ka hai: `fill(cnt, cnt + n + 1, 0)`.

Baaki aam galtiyan:

- **"Sample pass hua, to sahi padha."** Samples aksar tricky case chhupa lete hain.
- **"Subsequence yaani subarray."** Sirf subarray lagaataar hota hai.
- **"Jawab sample se alag hai, to galat hai."** "Print any" me nahi.
- **"t ≤ 10^4 aur n ≤ 2·10^5 yaani 2·10^9 steps."** Nahi, jab n ka jod seemit ho.
- **"Array reset kar diya, to sab saaf hai."** Counters, `vector`s aur graph lists bhi jaancho.
