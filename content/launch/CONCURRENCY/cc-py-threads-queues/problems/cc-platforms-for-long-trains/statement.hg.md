Ek railway junction par `k` chhote platforms hain. Lambi train ko ek saath `w` chahiye. Har aane wali train ek thread hai.

**Class `Yard` likho.** `Yard(k, make_semaphore)` shuru mein saare `k` platforms free rakhta hai. `make_semaphore(n)` `threading.Semaphore(n)` jaisa object deta hai, jisme `acquire(blocking=True)`, `release(n=1)` aur `with` hain. Saara waiting isi se karo.

- `enter(w)` tab return karta hai jab train ko `w` platforms mil jaayein. Trains **bilkul call karne ke order mein** andar jaati hain: chhoti train kisi waiting badi train se aage nahi nikalti.
- `try_enter(w)` us special train ke liye hai jo kabhi wait nahi karti. Agar koi wait nahi kar raha aur `w` platforms free hain, to wo unhe le kar `True` deta hai. Warna kuch nahi leta aur `False` deta hai.
- `leave(w)` `w` platforms wapas karta hai.

Andar wali trains tab tak rehti hain jab tak input unka departure na bole, aur kuch waiting trains kabhi andar nahi bhi aa sakti. Class ke aas paas ka program likha hua hai.
