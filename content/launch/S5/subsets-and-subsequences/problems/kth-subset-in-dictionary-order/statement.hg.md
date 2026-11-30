Hostel ke mess me `n` dishes hain, 1 se `n` tak numbered. Ek **thali** dishes ka koi bhi non-empty set hai. Mess manager Pandey ji ne har mumkin thali ek badi menu book me likhi hai, har line par ek, dish numbers ki badhti list ki tarah.

Lines **dictionary order** me hain: do lists ko left se number-dar-number milao; jis pehli jagah wo alag hon, wahan chhota number pehle aata hai; agar ek list pehle khatam ho jaaye (wo doosri ki shuruaat hai), to wo pehle aati hai. `n = 3` ke liye book ye hai:

```text
line 1: 1
line 2: 1 2
line 3: 1 2 3
line 4: 1 3
line 5: 2
line 6: 2 3
line 7: 3
```

Book me `2^n - 1` lines hain. Tumhe `t` sawaal milte hain. **Har `n` aur `k` ke liye line `k` wali thali print karo.**

Ek recursive function `kthList(lo, n, k, out)` likho (Python aur C me: `kth_list`) jo numbers `lo..n` se bani lists me `k`-vi list dhoondhe, book likhe bina:

- `j` se shuru hone wali lists hain akeli `[j]`, phir `j` ke baad `j+1..n` se bani koi bhi list, to wo `2^(n - j)` hain, ek ke baad ek;
- lists ke poore blocks skip karo jab tak `k` kisi `j` ke block me na aa jaaye;
- us block me akeli `[j]` pehle aati hai; warna jawab `j` hai aur phir `j+1..n` ki lists me list `k - 1`.

`k` `2^60 - 1` jitna bada ho sakta hai. `k` aur block sizes ke liye 64-bit integers lo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`), aur 64-bit wala shift karo: `1LL << (n - j)`.
