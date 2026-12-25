Ek courier company ek lambe rack me `n` cycles khadi karti hai, positions `1` se `n` tak. Position `i` wali cycle ka tag number `a_i` hai. Tags purane hain aur padhne me mushkil: do tags **confusable** hain agar unke numbers ka difference zyada se zyada `d` hai.

Supervisor `q` orders deta hai. Order `k` rack ka ek hissa batata hai, positions `l_k` se `r_k`. Us hisse ki cycle **clear** hai agar usi hisse ki **kisi doosri** cycle ka tag uske tag se confusable nahi hai. Hisse ke bahar ki cycles se koi matlab nahi.

**Har order ke liye uske hisse ki clear cycles gino.**

Function `clearTags(n, q, d, a, l, r)` likho (Python aur C me: `clear_tags`) jo ye `q` counts lautaye.
