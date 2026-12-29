Tumhe numbers ki list milti hai, cash box me hue badlav: aaya paisa **positive**, refund **negative**, aur free try **0**. Isi list se do cheezein nikaalo:

- saare numbers ka **sum**;
- **kitne numbers even hain**.

**Sum aur even numbers ki ginti print karo.**

Ek function likho jo dono jawab wapas de:

- C++: `void stats(const vector<long long>& a, long long& total, int& evens)` dono jawab caller ke variables me likhta hai;
- Java: `static long[] stats(long[] a)` chhota array `{total, evens}` lautata hai;
- Python: `stats(a)` pair `total, evens` lautata hai.

Aas-paas ka program input padhta hai, `stats` ko ek baar bulata hai aur dono jawab print karta hai. Yaad rakho ki `0` even hai, aur `-8` jaisa negative number bhi. Sum 2^31 − 1 se kaafi bada ho sakta hai, isliye use 64-bit type chahiye.
