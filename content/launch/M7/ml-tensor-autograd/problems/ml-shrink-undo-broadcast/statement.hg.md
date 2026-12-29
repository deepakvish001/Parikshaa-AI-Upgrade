Slope ko sum karke us shape mein wapas laao jo array ka NumPy broadcasting se stretch hone se pehle tha.

`Sheet` ek `value` (array) aur **usi shape** ka `slope` rakhta hai: `value` ka har cell thoda hile to final result kitna hilta hai.

Broadcasting missing axes **left mein** likhti hai aur size 1 wale har axis ko repeat karti hai. Jaise, 3 by 4 table mein 4 prices jodo to har price 3 cells mein use hota hai. Wapas aane wale slope ka bada shape `(3, 4)` hai, lekin prices ko `(4,)` shape ka slope chahiye.

Agar chhota cell $p$ bade cells $C(p)$ mein copy hua, to

$$\text{small}_p = \sum_{c \in C(p)} \text{slope}_c$$

**`shrink(slope, shape)` likho.** `slope` bade shape ka float array hai. `shape` tuple hai, stretch se pehle ka shape; ye `()` bhi ho sakta hai, bina axes ka ek number.

Theek us `shape` ka array return karo, jisme har cell mein uski saari copies ke slopes ka sum ho. Kuch stretch na hua ho to numbers waise hi rehte hain. `slope` ko mat badalna.
