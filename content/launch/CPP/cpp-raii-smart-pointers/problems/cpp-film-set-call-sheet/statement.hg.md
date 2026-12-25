Film set par `n` make-up rooms hain. Room mein baitha actor ek `shared_ptr<Actor>` se pakda hota hai. Assistant director ke paas `m` lines ki **call sheet** hai. Line sirf actor ko yaad rakhti hai: **uski wajah se actor kabhi rukna nahi chahiye**.

**Class `CallSheet` likho.**

- `CallSheet(int m)` lines `1` se `m` wali sheet banata hai, sab khaali.
- `void note(int k, const shared_ptr<Actor>& a)` line `k` par actor `a` likhta hai, pehle likhe ke upar. `a` kabhi khaali nahi hota.
- `shared_ptr<Actor> call(int k)` line `k` wala actor deta hai, ya khaali pointer agar line khaali hai ya actor ab exist nahi karta.
- `int stale()` un likhi hui lines ko ginta hai jinka actor ab exist nahi karta. Khaali line stale nahi hoti.

Class ke aas paas ka program likha hua hai. Wo rooms rakhta hai, aur ek `hand` jo ek actor ko pakad sakta hai. Actor tab tak exist karta hai jab tak koi room ya hand use pakde. Naye actors ko ids `1, 2, 3, ...` milti hain.
