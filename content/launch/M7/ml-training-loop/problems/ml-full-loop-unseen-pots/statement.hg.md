**Bar tak pahuncho.** Pottery class har matke ke do numbers likhti hai, bhatti ki garmi (900 se 1200) aur mitti mein bacha paani (3 se 27), aur baad mein ye bhi ki matka chatka (1) ya nahi (0). Har bhatti ka apna chhupa hua rule hai, aur wo seedha nahi hai: kuch bhattiyon mein matka range ke beech mein chatakta hai aur dono taraf safe hai.

Har bhatti ke liye tumhe training matke aur validation matke labels ke saath milte hain, aur naye matke bina labels ke. Badi bhattiyon mein lagbhag 20 mein se 1 label galat likha gaya hai; naye matke us se parkhe jaate hain jo unke saath sach mein hua.

**`learn_and_tell(X, y, Xv, yv, Xnew)` likho.** `X` aur `Xv` shape `(n, 2)` aur `(v, 2)` ke float arrays hain, `y` aur `yv` mein 0 aur 1 hain, aur `Xnew` ka shape `(m, 2)` hai. Ek hidden layer wala chhota network shuru se train karo, sirf NumPy se, aur `m` values 0 ya 1 ka array return karo, har naye matke ke liye ek.

**Bar:** har case mein kam se kam **82 percent** naye matke sahi hone chahiye. Badi bhattiyon mein do numbers par ek seedhi line zyada se zyada lagbhag 76 percent laati hai, aur aksar sirf 55.

Width, starting weights, rate, batches, epochs ki ginti aur rukne ka pal tum chunte ho. Jo chahiye wo ye hai:

$$h = \tanh(x W + b), \qquad s = h \cdot u + c, \qquad p = \frac{1}{1 + e^{-s}}$$

$$\text{loss} = -\frac{1}{|B|} \sum_{i \in B} \left( y_i \log p_i + (1 - y_i) \log(1 - p_i) \right), \qquad \frac{\partial\, \text{loss}}{\partial s_i} = \frac{p_i - y_i}{|B|}$$

Yahan $x$ ek matka hai, $W$, $b$, $u$ aur $c$ weights hain, aur $B$ matkon ka ek batch hai. Fixed seed lo, taaki tumhare program ke do runs ek hi baat kahein. Do mein se ek number kisi bhatti ke saare matkon ke liye same ho sakta hai, aur aisi bhattiyan bhi hain jinme koi matka nahi chatakta.
