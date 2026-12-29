Chhote array autograd engine mein `max` uske backward pass ke saath banao. Sirf jeetne wale numbers ko slope milta hai, aur tie wale use barabar baant-te hain.

Har array ek `Sheet` hai:

- `value` array hai; `slope` usi shape ka hai, zero se shuru hota hai aur jama karta hai ki har number ke saath result kitna badalta hai.
- `parents` wo sheets hain jinse ye bani. `push` koi argument nahi leta aur is sheet ka slope, local derivative se multiply karke, parents ke slopes mein **jodta** hai.
- `settle(seed)` aakhri sheet ke slope par `seed` rakhta hai aur saare pushes chalata hai.

Ek group ka maximum $m$ ho jo $k$ baar aaya, aur us maximum par slope $g$:

$$\text{slope}(x_i) \mathrel{+}= \frac{g}{k} \text{ if } x_i = m, \text{ else } 0$$

**Method `Sheet.max(axis, keepdims)` likho.** `axis` `None` (poori sheet ek group), ek whole number, ya alag alag axes ka tuple hai. Axis negative ho sakta hai: `-1` aakhri wala. `keepdims` true ho to har reduced axis length 1 ke saath rehta hai, warna hat jaata hai. Naya `Sheet` return karo jiska `value` maxima ho, parent ye sheet ho aur `push` sahi ho.

Program **usi** sheet ke kai maxima maangta hai, phir har ek ko apne seed ke saath settle karta hai, to slopes jud-te jaate hain. `value` ko mat badalna.
