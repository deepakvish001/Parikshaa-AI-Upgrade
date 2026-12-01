Indore ki ek anaaj mandi har din ka vyapaar rupayon me likhti hai. Manager ko lagaatar k dinon ke har aise set par ek **alert** milta hai jiska kul vyapaar `limit` se **zyada** ho. Alerts gino.

Pehli line me `n`, `k` aur `limit` hain (1 ≤ k ≤ n ≤ 10^5, 1 ≤ limit ≤ 10^14). Doosri line me `n` numbers hain: din 1 se `n` tak ka vyapaar, har ek 1 se 10^9 tak. 1 number print karo: lagaatar `k` dinon ki kitni windows ka total `limit` se zyada hai. `limit` ke barabar total alert nahi hai. Agar koi window alert nahi, to 0 print karo.

3 cheezon par nazar rakho: windows n - k + 1 hain, to aakhri wali mat chhodo; total 2^31 - 1 paar kar sakta hai; aur k, n ke barabar ho sakta hai.

`n = 7`, `k = 3`, `limit = 1500` aur vyapaar `400 700 300 650 200 900 500` ke liye 5 window totals 1400, 1650, 1150, 1750 aur 1600 hain. Unme se 3, 1500 se zyada hain, to `3` print karo. `n = 4`, `k = 2`, `limit = 1000` aur vyapaar `500 500 600 300` ke liye totals 1000, 1100 aur 900 hain, to `1` print karo.
