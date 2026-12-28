Relay race mein team ka best time sirf sabse tez runner tay karta hai. Wapsi mein maximum bhi aise hi chalta hai: **slope sirf un numbers ko milta hai jo jeete**. Jab kai numbers saath jeetein, to wo use barabar baant lete hain.

Hamara chhota engine har array ko ek `Sheet` mein rakhta hai:

- `value` array hai, `slope` ka shape wahi hai aur wo zero se shuru hota hai: usme jama hota hai ki har number se result kitna badalta hai.
- `parents` wo sheets hain jinse ye bani. `push` bina argument ka function hai jo is sheet ka slope, local derivative se guna karke, parents ke slopes mein **jodta** hai.
- `settle(seed)` aakhri sheet ke slope par `seed` rakhta hai aur saare push chalata hai.

Numbers ke ek group ke liye, jiska maximum $m$ hai, jo $k$ baar aata hai, aur us maximum par slope $g$ hai:

$$\text{slope}(x_i) \mathrel{+}= \frac{g}{k} \text{ if } x_i = m, \text{ else } 0$$

**Method `Sheet.max(axis, keepdims)` likho.** `axis` ya to `None` hai (poori sheet ek group hai), ya ek whole number, ya alag alag axes ka tuple. Axis negative ho sakta hai: `-1` aakhri hai. `keepdims` true ho to har reduce hua axis length 1 ke saath rehta hai, warna hat jaata hai. Ek nayi `Sheet` return karo jiski `value` maxima hon, parent ye sheet ho aur `push` sahi ho.

Program **usi** sheet ke kai maxima maangta hai, phir har ek ko uske apne seed se settle karta hai, isliye slopes judte jaate hain. `value` ko mat badalna.
