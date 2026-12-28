Ek relay team apne lap times ek page par likhti hai: har runner ki ek row, har lap ka ek column. Is page se coach totals aur averages banata hai: har runner ke, har lap ke, ya poore page ke. Inme se har ek ko apna slope lap times tak wapas bhejna hai.

Engine ke jo hisse yahan lagte hain:

- `Sheet(value, parents, push)` ek array `value` aur usi shape ka array `slope` rakhti hai. `parents` wo sheets hain jinse ye bani.
- `push` bina argument ka function hai. Jab ye call hota hai tab nayi sheet ka slope final hota hai, aur ye har parent ka hissa uske `slope` mein **jodta** hai.
- `settle(seed)` aakhri sheet par `seed` ko slope ki tarah rakhta hai aur har `push` ko call karta hai, aakhri sheet pehle.

**`squeeze(x, how, axis, keepdims)` likho.** `how` `"sum"` ya `"mean"` hai. `axis` `None` (saare axes) hai ya ek ya zyada alag axes ka tuple; negative axis ant se gina jaata hai, yaani `-1` aakhri axis hai. `keepdims` true ho to squeeze hue axes result mein size 1 ke saath rehte hain, `keepdims` false ho to gayab ho jaate hain. Nayi `Sheet` return karo jisme value, parents `(x,)` aur sahi `push` ho.

Mean un cells ki ginti se divide karta hai jo **ek** result mein gaye:

$$\text{mean}_g = \frac{1}{n_g} \sum_{c \in g} x_c$$

jahan $g$ ek result ke peeche ke cells ka group hai aur $n_g$ uska size. **Ek hi** page se kai totals aur averages bante hain, ek ke baad ek, aur unke saare hisse `x.slope` mein jama hote hain.
