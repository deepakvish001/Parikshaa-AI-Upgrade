Judwaa bhai-behen Aman aur Bina dono ek-ek gullak (mitti ka paise ka dabba) rakhte hain. Unki daadi ka ek mazedaar niyam hai: kuch dinon par judwaon ko **gullak badalne** padte hain, taaki har ek kuch samay doosre ki bachat sambhale.

Har test me Aman ke gullak ke paise, `a`, aur Bina ke gullak ke paise, `b`, se shuruaat hoti hai. Phir `m` din aate hain. Har din in me se ek hai:

- `S`: judwaa gullak badalte hain;
- `A x`: Aman jo gullak abhi pakde hai usme `x` rupaye daalta hai;
- `B x`: Bina jo gullak abhi pakde hai usme `x` rupaye daalti hai.

**Saare dinon ke baad, Aman ke haath wale gullak ke paise aur Bina ke haath wale gullak ke paise print karo.**

Ek helper `swapGullaks` likho jo do amounts ko badalta hai, aur har `S` din use bulao. Is samasya ka asli mudda ye hai ki aisa helper **caller ke** variables kaise badalta hai:

- C++: references lo, `void swapGullaks(long long& a, long long& b)`.
- C: addresses lo, `void swap_gullaks(long long *a, long long *b)`, aur `swap_gullaks(&a, &b)` bulao.
- Java: method apne caller ke do `long` variables swap nahi kar sakta, kyunki Java arguments by value bhejta hai. Do amounts ek holder me rakho, `long[] g = {a, b}`, aur `static void swapGullaks(long[] g)` likho.
- Python aur JavaScript: swap kiya hua pair lautao. Python me `a, b = swap_gullaks(a, b)` aur JavaScript me `[a, b] = swapGullaks(a, b)` likho.

Kuch baatein dhyan me rakho:

- Lagaataar do `S` din gullakon ko wapas shuruaat wali jagah rakh dete hain.
- Amounts lagbhag `5 · 10^13` rupaye tak badh sakte hain: 64-bit number lo (C++ aur C me `long long`, Java me `long`).
