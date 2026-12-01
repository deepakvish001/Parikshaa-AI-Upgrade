Ravi Bhiwandi me ek chhoti transport company chalata hai. Aaj raat ek container truck Delhi ke liye nikalta hai. Uska insurance **zyada se zyada** `W` paise ke maal ko cover karta hai. Godown me `n` consignments intezaar kar rahe hain, aur consignment `i` ki keemat `a_i` paise hai. Har consignment truck par **poora** jaata hai ya bilkul nahi.

Ravi jitni ho sake utni keemat bhejna chahta hai, cover paar kiye bina. **Consignments ke kisi set ki sabse badi kul keemat print karo jo zyada se zyada `W` ho.** Agar har consignment ki keemat `W` se zyada hai, to truck khaali jaata hai aur jawab `0` hai.

Numbers bade hain: ek consignment `10^12` paise (1000 crore rupaye, socho phones se bhara truck) ka ho sakta hai, aur total `3.6 · 10^13` tak ja sakta hai. 64-bit integers lo.

`n` 36 tak hone par saare `2^n` sets try karna bahut dheema hai. Do functions likho:

- `listSums(w, i, end, s, out)` (Python aur C me: `list_sums`): items `w[i..end − 1]` par ek pick / not-pick recursion jo har choice ka sum `out` me jodta hai. Iska base case `i = end` hai.
- `bestLoad(w, W)` (Python aur C me: `best_load`): items ko pehle `n / 2` (neeche round kiye) aur baaki me baanto, har half ke sums list karo, doosri list sort karo, aur pehle half ke har sum `x` ke liye jo zyada se zyada `W` ho, binary search se doosre half ka sabse bada sum `y` dhoondho jisme `x + y ≤ W`. Sabse achha `x + y` lautao.
