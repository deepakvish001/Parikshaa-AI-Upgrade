Parking ki camera photo ko tiles ki `gh` rows aur `gw` columns mein kaata gaya hai, aur har tile pehle se `D` numbers ka ek token hai. Poori photo ke baare mein sawaal ka jawab dene ke liye inke **aage** ek extra token lagaya jaata hai: **class token**. Wo har token se, khud se bhi, poochta hai ki wo kitna zaroori hai, aur unhe mila deta hai.

$N = gh \cdot gw$ tiles ke saath ye karo:

**Step 1.** Class token ko `N` tile tokens ke upar rakho. Isse $N + 1$ rows bante hain. Isme position table jodo, jisme har row ke liye ek row hai, row 0 class token ki. Result ko $Z$ kaho, jiski rows $z_0, z_1, \dots, z_N$ hain.

**Step 2.** Row `i` ki key $k_i = z_i W_K$ hai aur value $v_i = z_i W_V$ hai. Sirf class token poochta hai, query $q = z_0 W_Q$ se. Teeno weight tables ka shape `(D, d)` hai.

**Step 3.** Row `i` ka score aur weights ye hain

$$s_i = \frac{q \cdot k_i}{\sqrt{d}}, \qquad a_i = \frac{e^{s_i}}{\sum_{j=0}^{N} e^{s_j}}$$

**Step 4.** Output $o = \sum_{i=0}^{N} a_i v_i$ hai, `d` numbers ki ek row.

Log ye bhi dekhna chahte hain ki class token ne **photo mein kahan** dekha. Us map mein uska khud ko dekhna chhod diya jaata hai, aur tile weights ko aise scale karte hain ki unka jod 1 ho:

$$m_i = \frac{a_i}{\sum_{j=1}^{N} a_j}, \qquad i = 1, \dots, N$$

**`read_out(cls, tiles, pos, wq, wk, wv, gh, gw)` likho.** Shapes hain `(D,)`, `(N, D)`, `(N + 1, D)` aur teen baar `(D, d)`. Teen cheezein return karo: number $a_0$, map $m$ jiska shape `(gh, gw)` hai, aur output $o$ jiska shape `(d,)` hai. Tiles upar baayein se row by row di gayi hain, har row baayein se daayein.

Scores millions mein ho sakte hain, aur $a_0$ 1 ke itna paas ho sakta hai ki tiles ke liye kuch bachta na dikhe. Map tab bhi sahi hona chahiye. 10000 tiles ho sakti hain, aur sab tokens ke saamne sab tokens wali table memory limit mein nahi aati.
