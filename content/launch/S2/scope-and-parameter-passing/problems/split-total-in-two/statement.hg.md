Raghav aur Sohan bhai hain. Unke pita unke liye Indore ki Sarafa Bazaar lane me `n` dukaanon ki ek line chhod jaate hain, lane ki shuruaat se numbered. Har dukaan ka pichhle saal ka **profit** unhe pata hai. Jis dukaan me nuksaan hua, uska profit **negative** hai.

Wo lane ko ek jagah se baant-te hain: Raghav **pehli `k` dukaanein** leta hai, aur Sohan **baaki saari**. Har bhai ko **kam se kam ek dukaan** milni chahiye, isliye `1 ≤ k ≤ n − 1`.

Wo chahte hain ki bantwara jitna ho sake utna barabar ho. Bantware ka **difference** hai `|(sum of Raghav's profits) − (sum of Sohan's profits)|`, yaani Raghav ke profits ke sum aur Sohan ke profits ke sum ka fark, bina minus sign ke.

**Sabse chhote difference wala `k` dhoondho, aur `k` aur wo difference print karo.** Agar kai `k` ek hi sabse chhota difference dein, to unme se **sabse chhota** `k` print karo.

Ek function likho jo dono jawab wapas de:

- C++: `void bestSplit(const vector<long long>& a, int& bestK, long long& bestDiff)`;
- Java: `static long[] bestSplit(long[] a)` `{bestK, bestDiff}` lautata hai;
- Python: `best_split(a)` pair `best_k, best_diff` lautata hai.

Aas-paas ka program input padhta hai, function ko ek baar bulata hai aur dono jawab print karta hai. Sums 2^31 − 1 se upar ja sakte hain, isliye 64-bit types use karo. Lane me 5·10^4 tak dukaanein ho sakti hain, isliye har `k` aazmana aur har baar dono hisson ko phir se jodna bahut dheema hai.
