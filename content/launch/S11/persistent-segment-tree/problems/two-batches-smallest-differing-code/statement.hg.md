State Archive me `n` files ek line me khadi hain. File `i` par subject code `a[i]` likha hai. Kai files ka code ek ho sakta hai.

Position `l` se `r` tak ki files ka group ek **batch** hai. Batch ke andar kram se matlab nahi; bas ye ki har code ki kitni files hain.

Tumhe `q` baar do batches, `l1..r1` aur `l2..r2`, ki tulna karni hai. Dono batches overlap kar sakte hain aur unka size alag ho sakta hai.

**Har tulna me sabse chhota code batao jiski files ki ginti dono batches me ek jaisi nahi hai, aur us code ke saath dono gintiyan.** Agar har code ki ginti dono me barabar hai, to `-1` batao.

Function `firstDifference(n, a, q, l1, r1, l2, r2)` likho (Python aur C me: `first_difference`) jo har tulna ke liye ek triple `(code, c1, c2)` lautaye, jahan `c1` aur `c2` pehle aur doosre batch ki gintiyan hain, aur batches ek jaise hon to `(-1, 0, 0)`.
