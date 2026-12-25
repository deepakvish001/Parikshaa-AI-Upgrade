Belapur ke mele me ek chalne wala game hai. `n` posts hain, aur har walk post `1` se shuru hoti hai. Kisi post se zyada se zyada ek raasta **left** post ko aur ek raasta **right** post ko jaata hai, aur post `1` se har post tak theek ek hi raasta hai. Post `i` par `val[i]` points likhe hain, jo negative bhi ho sakte hain.

Walk raaston se neeche jaati hai aur ek **end post** par khatam hoti hai, yaani wo post jisse aage koi raasta nahi. Uska score uski saari posts ke points ka sum hai.

**Post `1` se kisi end post tak ki har wo walk list karo jiska score theek `target` hai**, left se right ke kram me: har fork par left post wali saari walks, right post wali walks se pehle aati hain.

Function `pathSum(n, val, left, right, target)` likho (Python aur C me: `path_sum`). Arrays me index `1..n` use hote hain, aur `0` matlab koi post nahi. Walks ki list lautao, har walk post `1` se neeche ke points ki list hai. C me saari walks ke points ek ke baad ek `flat` me likho, har walk ki length `len` me, aur walks ki ginti return karo.
