`n` students `1` se `n` numbered hain; student `i` room `val[i]` me rehta hai aur notice student `nxt[i]` ko batata hai, ya `nxt[i]` `0` ho to kisi ko nahi. Tumhe `q` sawaal milte hain, har ek me student `s` aur number `k`. Notice sunne wala **1st** `s` hai, 2nd `nxt[s]`, aur aage isi tarah.

**Har sawaal ke liye `k`-th sunne wale ka room print karo, ya `none` agar notice `k` logon se pehle ruk jaaye.**

Students arrays me nodes hain: `val[i]` node `i` ki value, `nxt[i]` uska arrow, `0` matlab null. Arrays par chal sakte ho ya asli nodes bana sakte ho.

`kthValue(start, k, val, nxt)` function likho (Python aur C me: `kth_value`). Ye `k`-th aadmi ka room, ya koi na ho to `-1`, lautaata hai; `-1` par `none` print karo.

- Notice kabhi loop nahi karta.
- `k = 1` start khud hai.
- `k`, `n` se bahut bada ho sakta hai. Notice rukte hi ruk jao: `0` ka `nxt` kabhi mat lo.
