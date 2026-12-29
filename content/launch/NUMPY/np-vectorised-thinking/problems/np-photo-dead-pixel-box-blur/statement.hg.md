**`soften(img, k)` likho.** `img` `0` se `255` tak grey values ka grid hai, **dead pixels** `-1` hain. Usi shape ka integer array nayi values ke saath return karo.

**Har** pixel ko, dead ko bhi, `k` rows aur `k` columns tak door wale un pixels ka average, **neeche round** karke, milta hai jo tasveer ke andar hain aur dead nahi. Koi na bache to nayi value `-1` hai. Saari nayi values purani tasveer se aati hain.

`k` bada ho sakta hai, isliye poore arrays par kaam karo aur time ko `k` ke saath badhne mat do.
