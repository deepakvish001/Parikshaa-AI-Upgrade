Chhote autograd engine ke liye chune hue axes par sum aur mean unke backward pass ke saath likho.

Yahan use hone wale engine parts:

- `Sheet(value, parents, push)` array `value` aur usi shape ka array `slope` rakhta hai. `parents` wo sheets hain jinse ye bani.
- `push` koi argument nahi leta. Jab wo call hota hai, nayi sheet ka slope final hota hai, aur wo har parent ka hissa us parent ke `slope` mein **jodta** hai.
- `settle(seed)` end sheet par `seed` ko slope rakhta hai aur har `push` call karta hai, aakhri sheet pehle.

**`squeeze(x, how, axis, keepdims)` likho.** `how` `"sum"` ya `"mean"` hai. `axis` `None` (saare axes) ya ek ya zyada alag axes ka tuple hai; negative axis end se gina jaata hai, to `-1` aakhri hai. `keepdims` true ho to reduced axes size 1 ke saath result mein rehte hain, `keepdims` false ho to gaayab. Value, parents `(x,)` aur sahi `push` wala naya `Sheet` return karo.

Mean utne cells se divide karta hai jitne **ek** result mein gaye:

$$\text{mean}_g = \frac{1}{n_g} \sum_{c \in g} x_c$$

jahan $g$ ek result ke peeche ke cells ka group hai aur $n_g$ uska size. **Usi** sheet se kai sums aur means ek ke baad ek bante hain, aur unke saare hisse `x.slope` mein jama hote hain.
