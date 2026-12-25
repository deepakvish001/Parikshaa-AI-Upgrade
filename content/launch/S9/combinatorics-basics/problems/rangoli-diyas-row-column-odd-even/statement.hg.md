Ek rangoli `h` rows aur `w` columns ki grid ki tarah bani hai. Uske cells me mitti ke holders **ek ek karke** lagaye jaate hain, kul `k` holders, ek cell me kabhi do nahi. Holder khaali andhera reh sakta hai ya usme jalta diya rakha ja sakta hai.

Ghar ke bade ki har line ke liye ek ichha hai. Row `i` me aakhir me jalte diyon ki ginti **odd** honi chahiye agar `a[i] = 1`, aur **even** agar `a[i] = 0`. Isi tarah `b[j]` column `j` ki ichha hai. Zero even hai, aur bina holder wali line me zero jalte diye hain.

**Har naye holder ke baad batao ki ab tak lage holders me diye jalane ke kitne tareeke hain jinme har row aur har column ki ichha poori ho**, modulo `1000000007`. Do tareeke alag hain agar koi holder ek me jala ho aur doosre me bujha.

Function `waysAfterEach(a, b, cells)` likho (Python aur C me: `ways_after_each`) jo ye `k` counts lautaye.
