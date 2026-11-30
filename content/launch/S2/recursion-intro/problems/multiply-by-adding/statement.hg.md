College mess ek thali `a` rupaye me bechta hai. Har din ke ant me manager ko `b` pata hota hai, us din biki thaliyon ki ginti. Use din ka paisa chahiye, `a × b`. Par purane cash calculator ki `×` key tooti hai: **sirf `+` chalta hai**.

Tumhe `t` din milte hain. Har din ke liye `a` aur `b` milte hain. **`a × b` print karo, us din ka paisa, sirf jod (addition) se nikaal kar.**

Ise ek recursive function `multiply(a, b)` se likho:

- base case `b = 0` hai: koi thali nahi biki matlab `0` rupaye;
- warna ek aur thali `a` jodti hai, to `multiply(a, b) = a + multiply(a, b − 1)`.

`a × b` ke liye `*` operator use mat karo. Jawab `5 · 10^12` tak bada ho sakta hai, isliye 64-bit number lo (C++ aur C me `long long`, Java me `long`).
