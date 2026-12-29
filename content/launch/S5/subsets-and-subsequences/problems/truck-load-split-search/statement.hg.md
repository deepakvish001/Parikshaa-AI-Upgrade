Truck ka insurance zyada se zyada `W` paise cover karta hai. `n` consignments hain, `i`-we ki value `a_i`; har ek poora jaata hai ya nahi.

**Consignments ke set ka sabse bada total jo `W` tak ho, print karo** (har ek `W` se zyada ho to `0`).

Ek consignment `10^12` paise (1000 crore rupaye) ka ho sakta hai aur totals `3.6 · 10^13` tak: 64-bit integers use karo. `n` 36 tak hai, saare `2^n` sets bahut slow hain. Likho:

- `listSums(w, i, end, s, out)` (Python aur C me: `list_sums`): `w[i..end − 1]` par pick / not-pick recursion jo har chunaav ka sum `out` me daale; base case `i = end`.
- `bestLoad(w, W)` (Python aur C me: `best_load`): pehle `n / 2` (neeche round) aur baaki me baanto, dono halves ke sums banao, doosre ko sort karo, aur har pehle half ke sum `x ≤ W` ke liye binary search se sabse bada `y` dhoondo jahan `x + y ≤ W`. Sabse achha `x + y` lautaao.
