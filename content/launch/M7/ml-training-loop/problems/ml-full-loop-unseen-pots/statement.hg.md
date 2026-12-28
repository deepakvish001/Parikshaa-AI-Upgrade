**Bar tak pahuncho.** Pottery class har matke ke das numbers likhti hai. Baad mein wo ye bhi likhti hai ki matka chatka (1) ya nahi (0). Das numbers is kram mein hain:

- bhatti ki garmi, mitti mein bacha paani (percent), deewar ki motai (mm);
- sukhane ke din, wazan (kg), mitti mein ret (percent);
- bhatti mein ghante, hawa ki nami (percent), ret ke daane ka size (mm);
- thanda hone ki speed (degrees ek ghante mein).

Har bhatti ka apna chhupa hua rule hai, aur wo seedha nahi hai.

Har bhatti ke liye tumhe training matke aur validation matke labels ke saath milte hain, aur naye matke bina labels ke. Badi bhattiyon mein lagbhag 25 mein se 1 label galat likha gaya hai; naye matke us se parkhe jaate hain jo unke saath sach mein hua.

**`learn_and_tell(X, y, Xv, yv, Xnew)` likho.** `X` aur `Xv` shape `(n, 10)` aur `(v, 10)` ke float arrays hain, `y` aur `yv` mein 0 aur 1 hain, aur `Xnew` ka shape `(m, 10)` hai. Ek hidden layer wala chhota network shuru se train karo, sirf NumPy se, aur `m` values 0 ya 1 ka array return karo, har naye matke ke liye ek.

**Bar:** har case mein kam se kam **84 percent** naye matke sahi hone chahiye. Badi bhattiyon mein das numbers par ek seedhi line aadhe se bas thode zyada sahi laati hai, aur sabse milte-julte jaane hue matkon ka vote lagbhag 4 mein se 3.

Width, starting weights, rate, batches, epochs ki ginti aur rukne ka pal tum chunte ho. Jo chahiye wo ye hai:

$$h = \tanh(x W + b), \qquad s = h \cdot u + c, \qquad p = \frac{1}{1 + e^{-s}}$$

$$\text{loss} = -\frac{1}{|B|} \sum_{i \in B} \left( y_i \log p_i + (1 - y_i) \log(1 - p_i) \right), \qquad \frac{\partial\, \text{loss}}{\partial s_i} = \frac{p_i - y_i}{|B|}$$

Yahan $x$ ek matka hai, $W$, $b$, $u$ aur $c$ weights hain ($k$ hidden units ho to $W$ ka shape $10 \times k$ hai, $b$ aur $u$ mein $k$ numbers hain, $c$ ek number hai), aur $B$ matkon ka ek batch hai. Fixed seed lo, taaki tumhare program ke do runs ek hi baat kahein. Das mein se ek number kisi bhatti ke saare matkon ke liye same ho sakta hai, aur aisi bhattiyan bhi hain jinme koi matka nahi chatakta.
