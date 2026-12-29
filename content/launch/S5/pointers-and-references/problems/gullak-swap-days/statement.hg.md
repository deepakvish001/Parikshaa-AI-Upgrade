Aman aur Bina dono ke paas ek gullak hai. Har test `a` rupaye Aman ke aur `b` Bina ke gullak se shuru hota hai, phir `m` din:

- `S`: dono gullak badal lete hain;
- `A x`: Aman apne abhi wale gullak me `x` rupaye daalta hai;
- `B x`: Bina apne abhi wale gullak me `x` rupaye daalti hai.

**Saare dino ke baad Aman ke paas wale aur Bina ke paas wale gullak ka paisa print karo.**

`swapGullaks` helper likho jo dono amounts badle, aur har `S` din call karo. Asli baat ye hai ki wo **caller ke** variables kaise badalta hai:

- C++: `void swapGullaks(long long& a, long long& b)` (references).
- C: `void swap_gullaks(long long *a, long long *b)`, call `swap_gullaks(&a, &b)`.
- Java: method apne caller ke do `long` variables swap nahi kar sakta (pass by value). Holder `long[] g = {a, b}` aur `static void swapGullaks(long[] g)` use karo.
- Python aur JavaScript: swapped pair return karo: `a, b = swap_gullaks(a, b)`, `[a, b] = swapGullaks(a, b)`.

Lagaatar do `S` din ek doosre ko kaat dete hain. Amounts lagbhag `5 · 10^13` tak ja sakte hain: 64-bit number use karo (C++ aur C me `long long`, Java me `long`).
