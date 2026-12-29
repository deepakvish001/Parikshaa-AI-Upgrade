Binary tree me un end stations ke jode gino jo zyada se zyada `d` sections door hain. Tree junction `1` se shuru hota hai. Har station se zyada se zyada do lines aage jaati hain, ek **left** aur ek **right**, aur junction `1` se har station tak theek ek route hai. Do padosi stations ke beech ki line ek **section** hai.

**Halt** wo station hai jisse aage koi line nahi. Junction `1` halt tabhi hai jab `n = 1`. Do alag halts **close** hain jab unke beech ke route me zyada se zyada `d` sections hon.

**Close halts ke jode gino.** Har joda ek baar gina jaata hai.

Function `leafPairs(n, d, left, right)` likho (Python aur C me: `leaf_pairs`). Arrays me index `1..n` hain, aur `0` matlab koi line nahi. Jodon ki ginti lautao.
