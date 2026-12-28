Ek tutor exam mein pass (`1`) aur fail (`-1`) students ke beech ek border kheenchta hai. Student whole numbers ki ek row $x$ hai, jaise padhai ke ghante aur solve kiye papers. Border ki jagah weights $w$ (row ke har number ke liye ek) aur ek aur number $b$ se tay hoti hai: border wo saare points hain jahan $w \cdot x + b = 0$ hai. Jis taraf $w \cdot x + b$ positive hai, wo pass wali side hai.

Student $i$ ki **signed distance** batati hai ki wo border se kitna door hai:

$$m_i = \frac{y_i\,(w \cdot x_i + b)}{\|w\|}, \qquad \|w\| = \sqrt{\sum_j w_j^2}$$

Yahan $x_i$ student ki row hai, $y_i$ uska label (`1` ya `-1`) aur $\|w\|$ yaani $w$ ki length. Signed distance sahi side par positive hai aur galat side par negative. Border ka **gap** saare students mein sabse chhota $m_i$ hai, isliye koi galat side par ho to gap negative hota hai.

Tutor border ko bina ghumaye khiska bhi sakta hai: $w$ wahi rehta hai aur sirf $b$ badalta hai, kisi bhi real number par.

**`gap_of_the_line(X, y, w, b)` likho.** `X` ka shape `(n, d)` hai, `y` ka `(n,)`, `w` ka `(d,)`; teeno integer arrays hain aur `b` integer hai. Chaar cheezein return karo:

1. diye gaye border ka gap;
2. un **sab** students ke index jinki signed distance gap ke barabar hai, badhte kram mein, 0 se gine hue;
3. naya $b$ jo is $w$ ke liye gap ko sabse bada banata hai;
4. wo sabse bada gap (ye bhi negative ho sakta hai).
