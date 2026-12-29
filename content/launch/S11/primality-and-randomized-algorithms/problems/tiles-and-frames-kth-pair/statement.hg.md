`n` alag size ki tiles aur `n` frames hain; har tile theek ek frame me fit hoti hai, aur har frame me theek ek tile. Dono 1 se `n` tak numbered hain, aur numbers se size ke baare me kuch pata nahi chalta. **Wo tile batao jo `k`-vi sabse chhoti hai, aur wo frame jo uspar fit hota hai.**

Tum sirf ek tile ko ek frame me rakh sakte ho. `ask(i, j)` tile `i` ko frame `j` me rakhta hai aur lautata hai:

- `-1` agar tile frame se chhoti hai,
- `0` agar theek fit hai,
- `1` agar tile frame se badi hai.

Do tiles ko aapas me kabhi compare nahi kar sakte, na do frames ko. `ask` ko zyada se zyada `30·n + 100` baar call kar sakte ho. Uske baad program `Too many questions` ke saath ruk jaata hai.

Function `kthPair(n, k, ask)` likho (Python aur C me: `kth_pair`). Wo tile number aur frame number lautata hai. `ask` pehle se likha hua hai. C aur C++ me wo ek global function hai, isliye tumhare function ko sirf `n` aur `k` milte hain.
