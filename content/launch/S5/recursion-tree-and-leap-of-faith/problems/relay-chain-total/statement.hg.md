`n` runners `1` se `n` numbered hain. Runner `i` `v[i]` km daudta hai aur baton runner `next[i]` ko deta hai; `0` matlab race `i` par khatam. Race runner `1` se shuru hoti hai, kuch runners ko baton kabhi nahi milta, aur koi loop nahi.

**Runner 1 se shuru chain ke kul km print karo**, aakhri runner samet.

Recursive function `relayTotal(i)` likho (Python aur C me: `relay_total`): `i = 0` par: runner 0 hota hi nahi, race khatam ho chuki, kuch nahi bacha; warna `v[i] + relayTotal(next[i])`.

Chain me saare `10^5` runners ho sakte hain, isliye recursion `100001` calls gehri ho sakti hai:

- **C++**: aam 8 MB stack me aa jaata hai.
- **Java**: bade stack wale naye thread me chalao: `new Thread(null, () -> { ... }, "main", 1 << 27)`, phir `start()` aur `join()`. Starter ye karta hai.
- **Python**: `sys.setrecursionlimit` badhaao aur `threading.stack_size(1 << 26)` ke baad bane thread me chalao. Starter ye karta hai.
- **C aur JavaScript**: chain par loop safe hai.

Total `10^14` tak ja sakta hai: 64-bit number use karo (C++ aur C me `long long`, Java me `long`).
