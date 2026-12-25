Ek tile maker ke paas `n` square tiles hain, sab alag size ki. Ek badhai ne unke liye `n` square lakdi ke frames banaye: har tile theek ek frame me fit hoti hai, aur har frame me theek ek tile. Tiles aur frames mix ho gaye. Tiles 1 se `n` tak numbered hain, frames bhi, aur numbers se size ke baare me kuch pata nahi chalta.

Sizes itne paas hain ki aankh se farak nahi dikhta. Tum sirf ek tile ko ek frame me rakh sakte ho. `ask(i, j)` tile `i` ko frame `j` me rakhta hai aur lautata hai:

- `-1` agar tile dheeli hai (tile frame se chhoti hai),
- `0` agar theek fit hai,
- `1` agar andar nahi jaati (tile frame se badi hai).

Do tiles ko aapas me kabhi compare nahi kar sakte, na do frames ko.

**Wo tile batao jo `k`-vi sabse chhoti hai, aur wo frame jo uspar fit hota hai.** Tum `ask` ko zyada se zyada `30·n + 100` baar call kar sakte ho. Uske baad program `Too many questions` ke saath ruk jaata hai.

Function `kthPair(n, k, ask)` likho (Python aur C me: `kth_pair`). Wo tile number aur frame number lautata hai. `ask` pehle se likha hua hai. C aur C++ me wo ek global function hai, isliye tumhare function ko sirf `n` aur `k` milte hain.
