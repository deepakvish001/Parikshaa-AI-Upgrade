Ek photo printer mein `k` inks hain. Har ink `m` numbers ka ek **column** hai: wo picture ke `m` dots mein se har ek ko kitna badalti hai. Printer inks ko kisi bhi maatra $c$ mein milata hai (kaagaz par maatra negative bhi ho sakti hai) aur picture $A c$ banata hai, jahan $A$ inks ki table hai.

Customer ki picture $p$ aksar bilkul waisi nahi ban sakti. Printer wo picture $s = A c$ chhapta hai jo uske **sabse paas** ho, yaani jiska $\|p - s\|$ sabse chhota ho. $s$ ko $p$ ki parchhai samjho, un sab pictures par jo inks bana sakti hain.

Sirf inks se bani shape `(m, m)` ki ek table $P$ hai jo har picture ko uski parchhai mein badal deti hai:

$$s = P \, p$$

**`closest_pictures(inks, wanted)` likho.** `inks` shape `(m, k)` ka float array hai aur `wanted` shape `(count, m)` ka, har **row** mein ek picture. Do cheezein return karo: parchhaiyan, shape `(count, m)`, usi kram mein, aur $P$ ke diagonal ka sum, ek number.

Koi bhi ink baaki inks se nahi ban sakti. Par inks aapas mein right angle par nahi hain, aur `m` 12000 tak ho sakta hai: tab akeli table $P$ ko 1 GB se zyada chahiye.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
