Pass (`1`) aur fail (`-1`) students ke beech diye gaye linear border ka margin naapo, aur use khiskakar margin sabse bada karo.

Border wo saare points hain jahan $w \cdot x + b = 0$; positive taraf pass side hai. Student $i$ ki **signed distance** hai

$$m_i = \frac{y_i\,(w \cdot x_i + b)}{\|w\|}, \qquad \|w\| = \sqrt{\sum_j w_j^2}$$

$x_i$ student ki row, $y_i$ label aur $\|w\|$ $w$ ki length hai. Sahi taraf ye positive aur galat taraf negative hai. Border ka **gap** saare students ka sabse chhota $m_i$ hai, isliye koi galat taraf ho to negative.

Border ko ghumaye bina khiska bhi sakte ho: $w$ waisa hi aur sirf $b$ badlega, kisi bhi real number par.

**`gap_of_the_line(X, y, w, b)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`, `w` ka `(d,)`; sab integer arrays, aur `b` integer. **Chaar cheezein return karo:**

1. diye border ka gap;
2. un **saare** students ke indices jinki signed distance gap ke barabar hai, badhte kram mein, 0 se;
3. naya $b$ jo is $w$ ke liye gap sabse bada kare;
4. wo sabse bada gap (ye tab bhi negative ho sakta hai).
