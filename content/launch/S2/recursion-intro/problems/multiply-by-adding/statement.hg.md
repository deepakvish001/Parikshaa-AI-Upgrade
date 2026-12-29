Tumhe `t` din milte hain, har ek me `a`, ek thali ka price rupees me, aur `b`, bikne wali thalis ki ginti. **Us din ka paisa `a × b` print karo, sirf addition use karke.**

Ise ek recursive function `multiply(a, b)` se likho:

- base case `b = 0` hai: koi thali nahi biki matlab `0` rupaye;
- warna ek aur thali `a` jodti hai, to `multiply(a, b) = a + multiply(a, b − 1)`.

`a × b` ke liye `*` operator use mat karo. Jawab `5 · 10^12` tak bada ho sakta hai, isliye 64-bit number lo (C++ aur C me `long long`, Java me `long`).
