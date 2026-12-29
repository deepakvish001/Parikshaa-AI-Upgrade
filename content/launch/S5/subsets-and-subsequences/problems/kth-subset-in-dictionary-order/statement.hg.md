1 se `n` tak ke numbers ke saare non-empty sets badhti lists me, ek line me ek, **dictionary order** me likhe hain (jo list doosri ki shuruaat hai wo pehle). `n = 3` ke liye:

```text
line 1: 1
line 2: 1 2
line 3: 1 2 3
line 4: 1 3
line 5: 2
line 6: 2 3
line 7: 3
```

`2^n - 1` lines hain. **`t` sawaal `n k` me se har ek ke liye line `k` wali list print karo.**

Recursive function `kthList(lo, n, k, out)` likho (Python aur C me: `kth_list`) jo bina likhe `lo..n` se bani `k`-th list dhoonde:

- `j` se shuru lists `[j]`, phir `j` ke baad `j+1..n` ki koi list hain: kul `2^(n - j)`;
- poore blocks skip karo jab tak `k` kisi `j` ke block me na aa jaaye;
- wahan `[j]` pehle aata hai; warna `j` lo aur phir `j+1..n` ki list `k - 1`.

`k` `2^60 - 1` tak ho sakta hai: `k` aur block sizes ke liye 64-bit integers use karo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`), aur 64-bit one ko shift karo: `1LL << (n - j)`.
