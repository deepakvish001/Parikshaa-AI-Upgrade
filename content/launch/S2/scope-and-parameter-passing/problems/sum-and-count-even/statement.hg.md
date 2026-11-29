Kabir Diwali mela me ring-toss ka stall chalata hai. Har player ke liye wo notebook me ek number likhta hai: cash box me kitna badla. Jo paisa aaya wo **positive** hai, refund **negative** hai, aur free try **0** hai.

Raat ko use isi ek list se do jawab chahiye:

- saare numbers ka **sum**: poore din me stall ne kitna kamaya;
- **kitne numbers even hain**, kyunki uski helper Tara ko har even entry par ek laddoo milta hai.

**Sum aur even numbers ki ginti print karo.**

Ek function likho jo dono jawab wapas de:

- C++: `void stats(const vector<long long>& a, long long& total, int& evens)` dono jawab caller ke variables me likhta hai;
- Java: `static long[] stats(long[] a)` chhota array `{total, evens}` lautata hai;
- Python: `stats(a)` pair `total, evens` lautata hai.

Aas-paas ka program input padhta hai, `stats` ko ek baar bulata hai aur dono jawab print karta hai. Yaad rakho ki `0` even hai, aur `-8` jaisa negative number bhi. Sum 2^31 − 1 se kaafi bada ho sakta hai, isliye use 64-bit type chahiye.
