3 chhote statements, line-by-line padhe hue. Har program sample output chhapta hai.

**Hal kiya udaharan 1: theek 2 dukaanein (multi-test, sum of n).**

*Dukaan i item type a_i bechti hai. Wo types gino jo theek 2 dukaanein bechti hain. 1 ≤ t ≤ 10^4; har test: n (1 ≤ n ≤ 2·10^5), phir a_1, ..., a_n (1 ≤ a_i ≤ n). n ka jod 2·10^5 se zyaada nahi.*

- "1 ≤ a_i ≤ n": values n + 1 size ke array ka index ban sakti hain; map nahi chahiye.
- "exactly 2": 3 baar bikne wala type **nahi** ginta. `1 2 2 3 3 3` ka jawab 1 hai; "at least 2" se 2 aata.
- "sum of n": har test O(n); global `cnt` sirf cells 0 se n tak saaf karna hai.

Tests `1 2 2 3 3 3`, `4 4 1 1` aur `1` ke jawab 1, 2 aur 0.

**Hal kiya udaharan 2: koi apni seat par nahi (print any).**

*Length n ka permutation p chhapo jisme har i ke liye p_i ≠ i ho. Kai jawab hon to koi bhi chhapo. Koi na ho to -1 chhapo. 1 ≤ t ≤ 10^4, n ka jod ≤ 10^5.*

- "permutation": 1 se n tak har number theek ek baar.
- "print -1": n = 1 par p_1 ko 1 hi hona padega, to jawab -1. n ≥ 2 par jawab hota hai.
- "print any": 1 se baayen khiskao: `2 3 ... n 1`. Har value hilti hai.

Agar sample n = 3 ke liye `3 1 2` dikhaaye, to bhi checker hamara `2 3 1` accept karta hai.

**Hal kiya udaharan 3: achhe segments (tricky shabd).**

*Length kam se kam 2 wale non-decreasing subarrays gino. 1 ≤ a_i ≤ 10^9, n ka jod ≤ 2·10^5.*

- "subarray": lagaataar, subsequence nahi.
- "non-decreasing": baraabar padosi ginte hain, to `5 5 5` achha hai.
- "at least 2": akele elements nahi ginte.
- Jawab lagbhag 2·10^10 tak ja sakta hai: `long long` ya `long` lo.

`1 2 2 1 3` ke achhe subarrays `1 2`, `2 2`, `1 2 2` aur `1 3` hain: 4. Strict "increasing" se 2 aata. `5 5 5` ka jawab 3 hai. Jo element run ko length L tak badhaata hai, wo L - 1 subarrays jodta hai.
