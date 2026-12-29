Binary tree me top se leaf tak ka har wo path list karo jiske points ka sum `target` hai. `n` posts hain, aur har walk post `1` se shuru hoti hai. Kisi post se zyada se zyada ek raasta **left** post ko aur ek **right** post ko jaata hai. Post `i` par `val[i]` points hain, jo negative bhi ho sakte hain.

Walk ek **end post** par khatam hoti hai, yaani jis se aage koi raasta nahi. Uska score uski saari posts ke points ka sum hai.

**Post `1` se kisi end post tak ki har wo walk list karo jiska score theek `target` hai**, left se right: har fork par left post wali walks pehle aati hain.

Function `pathSum(n, val, left, right, target)` likho (Python aur C me: `path_sum`). Arrays me index `1..n` hain, aur `0` matlab koi post nahi. Walks ki list lautao, har walk post `1` se neeche ke points ki list hai. C me saari walks ke points ek ke baad ek `flat` me likho, har walk ki length `len` me, aur walks ki ginti return karo.
