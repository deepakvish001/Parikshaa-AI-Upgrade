Jaipur ki Sharma Sweets me Meena shaadi ke orders ke liye laddoo pack karti hai. Ek order `n` laddoo wale ek bade box me aata hai. Meena ek niyam se boxes todti hai:

- **1 se zyada** laddoo wala box **do naye boxes** me khaali hota hai: ek me `floor(n / 2)` laddoo aur doosre me `ceil(n / 2)`;
- theek **1** laddoo wala box toda nahi jaata. Wo taiyaar hai.

Wo tab tak chalti rehti hai jab tak har box me 1 laddoo na ho. Jaise, 3 ka box 1 aur 2 ke boxes banta hai, aur 2 ka box do boxes banta hai, har ek me 1. Kul milakar 1 + 2 + 2 = 5 boxes.

Tumhe `t` orders milte hain. **Har `n` ke liye print karo ki kul kitne boxes kabhi bane, pehla box bhi gin kar.**

Ek function `countBoxes(n)` likho (Python aur C me: `count_boxes`) jo ye number lautaye. Agar `n = 1` hai, to jawab `1` hai: pehla box hi akela box hai.

Ise recursion ki tarah socho: `countBoxes(n) = 1 + countBoxes(a) + countBoxes(b)`, jahan `a` aur `b` do hisse hain. Par `n` `2 · 10^9` tak ho sakta hai, aur har box ek-ek karke todna bahut dheema hai. Tez tareeka dhoondho. Jawab `2147483647` paar kar sakta hai, isliye 64-bit number lo (C++ aur C me `long long`, Java me `long`).
