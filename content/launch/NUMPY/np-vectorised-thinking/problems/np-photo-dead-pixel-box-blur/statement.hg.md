Ek photo studio ne purani tasveerein scan ki. Tasveer `0` se `255` tak grey values ka grid hai. Jo jagah scanner padh nahi paaya wo **dead pixels** hain, `-1` se marked.

Tasveer soft karne ke liye **har** pixel ko, dead ko bhi, nayi value milti hai: `k` rows aur `k` columns tak door wale pixels ka square dekho, sirf wo rakho jo tasveer ke andar hain aur dead nahi, aur unka average **neeche round** karke lo. Koi na bache to nayi value `-1` hai. Saari nayi values purani tasveer se aati hain.

**`soften(img, k)` likho.** Usi shape ka integer array return karo. `k` bada ho sakta hai, isliye poore arrays par kaam karo aur time ko `k` ke saath badhne mat do.
