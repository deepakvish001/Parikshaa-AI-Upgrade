Tehsil office ke ek clerk ki desk par files ek ek karke aati hain. File `i` me `p[i]` pages hain. Clerk bundles ki ek hi gaddi rakhta hai aur ek niyam hamesha maanta hai.

1. Wo nayi file ko gaddi ke **upar** ek alag bundle ki tarah rakhta hai.
2. Phir wo upar ke do bundles dekhta hai. Agar **neeche** wale me upar wale se **zyada pages nahi** hain, aur dono milakar **at most `c` pages** hain (itna uska stapler chhed sakta hai), to wo dono ko staple karke ek bundle bana deta hai.
3. Staple karne ke baad naye top ke saath step 2 dohrata hai. Wo tab rukta hai jab step 2 allowed na ho, ya sirf ek bundle bacha ho.

Uske baad hi agli file aati hai.

**Aakhri file ke baad ki gaddi batao: har bundle ke pages neeche se upar.**

Function `finalPile(c, p)` likho (Python aur C me: `final_pile`) jo ye list lautaye.
