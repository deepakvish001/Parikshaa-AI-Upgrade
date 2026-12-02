1. **Range sawaal ke liye hash map.** "a aur b ke beech" ko kram chahiye. Sort karo aur binary search lagao.
2. **Prefix sum + map me `seen[0] = 1` bhoolna.** Index 0 se shuru hone wale stretch ko khaali prefix chahiye. Iske bina shuru se aane wala har stretch chhoot jaata hai.
3. **Lookup se pehle current prefix ko map me daalna.** "Stretches gino" me pehle lookup, phir insert, warna length 0 ka stretch gina jaata hai.
4. **Contest me unsafe `unordered_map`.** Planted keys ise O(n²) bana deti hain. Seeded hash lo ya sort karo.
5. **Sorted copy se compare karna aur duplicates bhoolna.** Barabar values jagah badal sakti hain, to indexes nahi, values jaancho.
6. **`while (lo < hi)` ko `hi = mid - 1` ke saath milana.** Ye 2 templates milaata hai aur jawab chhod deta hai ya hamesha chalta rehta hai. 1 template rakho: answer variable ke saath `while (lo <= hi)`.
7. **`ans` ko range ke andar se shuru karna.** Use bahar se shuru karo (`hi + 1`, `-1` ya `n`), taaki "koi jawab nahi" dikhe.
8. **Aisa check jo monotone nahi.** x par binary search se pehle 1 line me bolo ki "x chalta hai" ka matlab "x + 1 chalta hai" kyun hai.
9. **Bina saboot ka greedy.** Sort karo, abhi ka sabse accha lo, aur phir chhote case par ek swap try karo. Agar 1 swap use behtar kar de, to greedy galat hai.
10. **Counts aur jawab `int` me.** 10^5 items ke pairs lagbhag 5·10^9 hain, 2^31 se zyada. `long long` ya `long` lo.
