Zyaadatar statements 1 file me kai tests rakhte hain:

*The 1st line contains t (1 ≤ t ≤ 10^4). Each test starts with n (1 ≤ n ≤ 2·10^5) ... It is guaranteed that the sum of n over all test cases does not exceed 2·10^5.*

Aakhri vaakya hi chaabi hai. Saare tests **milkar** zyaada se zyaada 2·10^5 elements rakhte hain: 1 test n = 2·10^5 wala, ya 10^4 tests n = 20 wale, par kabhi 10^4 bade tests nahi. To cost saare tests par jodo:

| Har test ka kaam | Worst total | Verdict |
|---|---|---|
| O(n) | 2·10^5 | Theek |
| O(n log n) | lagbhag 3.5·10^6 | Theek |
| O(n²) | 4·10^10 (1 test n = 2·10^5 wala) | TLE |
| O(MAX): global array ke saare 2·10^5 cells chhoona | 10^4 × 2·10^5 = 2·10^9 | TLE |

Aakhri line hi jaal hai: har test me poora array saaf karna t baar chukaana padta hai, chahe har test chhota ho.

> **Note:** "Sum of n" wali line **na** ho, to worst case t × max n hai. Tab har test bahut sasta hona chahiye.
