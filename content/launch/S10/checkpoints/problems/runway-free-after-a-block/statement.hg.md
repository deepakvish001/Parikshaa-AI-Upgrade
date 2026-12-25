`n` flights ek runway par tay kram me utarti hain, numbered `1` se `n`. Flight `i` minute `a_i` par airport pahunchti hai aur phir use `p_i` minute runway chahiye.

Flight tabhi utarna shuru karti hai jab wo pahunch chuki ho **aur** usse pehle wali flight khatam ho chuki ho. Arrival minutes sorted nahi hain: jaldi pahunchne wali flight bhi apni baari ka intezaar karti hai.

Tumhe do tarah ke `q` operations milte hain:

- `1 i a p`: flight `i` ab minute `a` par pahunchti hai aur `p` minute leti hai. Ye badlav bana rehta hai.
- `2 l r s`: maano sirf flights `l` se `r` utarti hain, kram me, aur runway minute `s` tak doosre kaam me busy hai. **Flight `r` kis minute par khatam hoti hai?** Isse kuch nahi badalta.

Function `runwayFree(a, p, ops)` likho (Python aur C me: `runway_free`) jo type 2 operations ke jawab kram me lautaye.
