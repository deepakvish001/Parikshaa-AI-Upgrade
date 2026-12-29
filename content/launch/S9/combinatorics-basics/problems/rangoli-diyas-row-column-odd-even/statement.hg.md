**Har naye holder ke baad, ab tak lage holders me diye jalane ke tareeke gino jinme har row aur har column ko uski zaroori parity mile, modulo `1000000007`.**

- Grid me `h` rows aur `w` columns hain. Cells me holders **ek ek karke** lagte hain, kul `k`, ek cell me kabhi do nahi. Holder andhera reh sakta hai ya usme jalta diya ho sakta hai.
- Row `i` me jalte diyon ki ginti **odd** honi chahiye agar `a[i] = 1`, aur **even** agar `a[i] = 0`. `b[j]` column `j` ke liye yahi hai.
- Zero even hai, aur bina holder wali line me zero jalte diye hain.
- Do tareeke alag hain agar koi holder ek me jala ho aur doosre me bujha.

Function `waysAfterEach(a, b, cells)` likho (Python aur C me: `ways_after_each`) jo ye `k` counts lautaye.
