`t` ke wo substrings gino jo code `p` ke andar noise ka ek block daalne se bante hain.

- `t` ek lambi reading hai aur `p` `m` letters ka code.
- Substring `t[a..b]` **noisy read** hai agar aise ban sake: `p` ko pehle aur aakhri hisse me kaato, **dono non-empty**, aur beech me noise ke `g` letters daalo, `1 ≤ g ≤ G`. Noise ke letters kuch bhi ho sakte hain.

**Aise pairs `(a, b)` gino jinke liye `t[a..b]` noisy read hai.** Substring ek hi baar gina jaata hai, chahe kai cuts use samjhayein. Alag positions ki same strings alag gini jaati hain.

Function `countNoisy(t, p, G)` likho (Python aur C me: `count_noisy`) jo ye ginti lautaye.
