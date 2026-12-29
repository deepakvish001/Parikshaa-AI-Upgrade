Wo group sizes `k` gino jinke liye `C(n, k)` `p^e` se divide hota hai.

- `C(n, k)` `n` me se `k` cheezein chunne ke tareeke hain. Ye `k` customers ke saare groups ki list me lines ki ginti hai.
- Lines theek `p^e` lines ke bundles me chhapti hain, jahan `p` prime hai.
- Size `k` **neat** hai agar koi line na bache, yaani `p^e` `C(n, k)` ko divide kare.

**`0 ≤ k ≤ K` wale neat sizes `k` gino.**

`t` independent sawaal hain. Function `countSizes(n, K, p, e)` likho (Python aur C me: `count_sizes`) jo unme se ek ka jawab de.
