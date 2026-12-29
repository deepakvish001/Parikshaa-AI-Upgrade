`s` ke saare palindrome substrings me `k`-th sabse chhoti keemat nikaalo.

Letter `a` ki keemat `p_1` rupaye, `b` ki `p_2`, aur aise `z` tak, jiski `p_26`.

**Mirror piece** `s` ke saath wale letters ka wo block hai jo dono taraf se same padhta hai. Uski keemat uske letters ki total keemat hai. List me **har** mirror piece ki keemat hai, har jagah ke liye ek baar, saste se mehnge sorted.

**List ki k-th keemat lautao**, ya `-1` agar `k` se kam keematein hain.

Function `kthCheapest(s, price, k)` likho (Python aur C me: `kth_cheapest`).
