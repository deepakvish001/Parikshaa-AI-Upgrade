**Har order ke liye rack ke us hisse ki clear cycles gino.**

- `n` cycles positions `1` se `n` par khadi hain. Position `i` wali cycle ka tag number `a_i` hai.
- Do tags **confusable** hain agar unke numbers ka difference zyada se zyada `d` hai.
- `q` orders hain. Order `k` positions `l_k` se `r_k` batata hai.
- Us hisse ki cycle **clear** hai agar usi hisse ki **kisi doosri** cycle ka tag uske tag se confusable nahi hai. Hisse ke bahar ki cycles se koi matlab nahi.

Function `clearTags(n, q, d, a, l, r)` likho (Python aur C me: `clear_tags`) jo ye `q` counts lautaye.
