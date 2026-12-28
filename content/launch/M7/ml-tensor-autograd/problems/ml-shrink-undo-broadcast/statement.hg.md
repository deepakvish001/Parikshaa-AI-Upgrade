Ab se hamara engine numbers ke poore page ke saath kaam karta hai. Ek `Sheet` ek `value` (array) rakhti hai aur **usi shape** ka ek `slope`: `value` ka har cell thoda hile to final result kitna hilta hai.

Pottery class mein 4 glaze prices ko 3 batches aur 4 pots ki table mein joda jaata hai. NumPy chhote array ko bade par phailata hai: jo axes nahi hain unhe **left mein** likhta hai, aur size 1 wale har axis ko dohrata hai. Isliye ek price 3 cells mein lagti hai, aur un sab 3 ki zimmedaari usi ki hai. Jo slope wapas aata hai uski shape badi hai, `(3, 4)`, par prices ko `(4,)` shape ka slope chahiye.

Agar chhota cell $p$ bade cells $C(p)$ mein copy hua tha, to

$$\text{small}_p = \sum_{c \in C(p)} \text{slope}_c$$

**`shrink(slope, shape)` likho.** `slope` badi shape ka float array hai. `shape` ek tuple hai, phailne se pehle chhote array ki shape; ye `()` bhi ho sakti hai, yaani bina axis ka akela number. Theek usi `shape` ka array return karo, jisme har cell mein uski saari copies ke slopes ka sum ho. Agar kuch phaila hi nahi tha, to numbers waise hi rehte hain. `slope` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur jo tum return karte ho uski shape aur numbers print karta hai.
