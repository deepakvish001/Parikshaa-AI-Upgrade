Tumhe ek row me `n` shops ke profits milte hain, kuch **negative** bhi. Row ko ek jagah se kaato: **pehli `k` shops** ek bhai ko aur **baaki sab** doosre ko. Har side me **kam se kam ek shop** ho, to `1 ≤ k ≤ n − 1`. Bhai Raghav (pehla part) aur Sohan (baaki) hain. Split ka **difference** `|(sum of Raghav's profits) − (sum of Sohan's profits)|` hai.

**Sabse chhote difference wala `k` dhoondho, aur `k` aur wo difference print karo.** Agar kai `k` ek hi sabse chhota difference dein, to unme se **sabse chhota** `k` print karo.

Ek function likho jo dono jawab wapas de:

- C++: `void bestSplit(const vector<long long>& a, int& bestK, long long& bestDiff)`;
- Java: `static long[] bestSplit(long[] a)` `{bestK, bestDiff}` lautata hai;
- Python: `best_split(a)` pair `best_k, best_diff` lautata hai.

Aas-paas ka program input padhta hai, function ko ek baar bulata hai aur dono jawab print karta hai. Sums 2^31 − 1 se upar ja sakte hain, isliye 64-bit types use karo. Lane me 5·10^4 tak dukaanein ho sakti hain, isliye har `k` aazmana aur har baar dono hisson ko phir se jodna bahut dheema hai.
