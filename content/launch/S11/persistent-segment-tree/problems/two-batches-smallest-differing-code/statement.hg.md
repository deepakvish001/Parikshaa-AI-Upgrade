`n` files ek line me hain, aur file `i` par subject code `a[i]` hai; kai files ka code ek ho sakta hai. Position `l` se `r` tak ki files ek **batch** hai, aur usme sirf har code ki files ki ginti matter karti hai.

**Batches `l1..r1` aur `l2..r2` ki `q` tulnaon me se har ek ke liye wo sabse chhota code batao jiski files ki ginti dono me ek jaisi nahi hai, aur us code ke saath dono gintiyan.** Agar har code ki ginti dono me barabar hai, to `-1` batao. Batches overlap kar sakte hain aur unka size alag ho sakta hai.

Function `firstDifference(n, a, q, l1, r1, l2, r2)` likho (Python aur C me: `first_difference`) jo har tulna ke liye ek triple `(code, c1, c2)` lautaye, jahan `c1` aur `c2` pehle aur doosre batch ki gintiyan hain, aur batches ek jaise hon to `(-1, 0, 0)`.
