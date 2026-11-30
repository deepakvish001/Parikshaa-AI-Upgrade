Sports day par hamara school ek lambi relay karata hai. `n` runners hain, `1` se `n` tak numbered. Runner `i` `v[i]` km daudta hai aur phir baton runner `next[i]` ko deta hai. Agar `next[i]` `0` hai, to runner `i` aakhri hai: race usi ke saath khatam hoti hai.

Race hamesha runner `1` se shuru hoti hai. Kuch runners ko baton kabhi nahi milta: wo chain par nahi hain. Baton kabhi loop me nahi ghoomta, to race hamesha khatam hoti hai.

**Runner 1 se shuru hone wali chain ke total km print karo**, aakhri runner ko milakar.

Ek recursive function `relayTotal(i)` likho (Python aur C me: `relay_total`) jo runner `i` se race ke ant tak ke total km lautaye:

- base case `i = 0` hai: runner 0 hai hi nahi, race khatam ho gayi, aur kuch nahi bacha;
- warna jawab `v[i] + relayTotal(next[i])` hai.

Chain me saare `10^5` runners ho sakte hain, to recursion `100001` calls gehri ho sakti hai. Ye kai setups ki default seema se zyada gehra hai:

- **C++**: `10^5` chhote frames aam 8 MB stack me aa jaate hain.
- **Java**: apna kaam bade stack wale naye thread me chalao: `new Thread(null, () -> { ... }, "main", 1 << 27)`, phir `start()` aur `join()`. Starter ye pehle se karta hai.
- **Python**: `sys.setrecursionlimit` se limit badhao aur `threading.stack_size(1 << 26)` ke baad bane thread me chalao. Starter ye pehle se karta hai.
- **C aur JavaScript**: chain par chalne wala loop surakshit raasta hai.

Total `10^14` tak ja sakta hai. Iske liye 64-bit number lo (C++ aur C me `long long`, Java me `long`).
