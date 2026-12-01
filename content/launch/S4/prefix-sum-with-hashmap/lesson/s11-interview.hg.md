Ye pattern kai pasandeeda sawaalon ke peeche hai: "subarray sum equals k", "count subarrays divisible by k", "longest subarray with equal 0s and 1s", "continuous subarray whose sum is a multiple of k" aur "count subarrays with XOR k". Lagbhag 1300 se 1700 rating wale contests me ye ek transform ke peeche chhupa hota hai: balance, remainder, parity ya letter mask.

Achha jawab ek raasta pakadta hai:

1. Brute force batao: running total ke saath har stretch, O(n²).
2. Sign ke baare me poochho. Values 0 ya zyada? Window chal sakta hai. Negative values? Prefix + map.
3. Identity likho: l..r ka total = `pre[r] - pre[l-1]`, to `pre - k` dhoondho.
4. Batao map kya rakhta hai: "kitne" ke liye ginti, "sabse lamba" ke liye pehla index.
5. Shuruaati entry batao, aur kyun: khaali prefix.
6. Kharcha batao: average O(n) time, O(n) memory, 64-bit prefix aur ginti.
7. Bol kar test karo: k = 0, index 0 se shuru hone wala jawab, saari values 0, negative values, koi jawab nahi.

> **Note:** Aam follow-up hai "aur sabse chhota?" Har prefix ka pehle ki jagah aakhri index rakho, aur sabse chhota `r - j` lo.
