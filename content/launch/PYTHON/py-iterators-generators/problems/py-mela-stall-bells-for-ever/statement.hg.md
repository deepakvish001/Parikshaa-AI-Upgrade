Ek mele mein khane ke stalls ki do lanes hain. Har stall par ghanti hai: wo pehli baar minute `s` par bajti hai, aur phir har `p` minute par, **hamesha ke liye**.

**Generator `rings(bells)` likho.** `bells` ek lane ke pairs `(s, p)` ki list hai. Generator pairs `(minute, how_many)` yield karta hai: har wo minute jab us lane ki kam se kam ek ghanti bajti hai, sabse pehle wale se, aur us waqt kitni ghantiyan bajti hain. Ye kabhi khatam nahi hota.

Iske aas paas ka program likha hua hai. Wo har lane ka ek generator banata hai, aur har request ek lane ki sirf agli `k` values leti hai. Usi lane ki baad wali request wahin se aage badhti hai.
