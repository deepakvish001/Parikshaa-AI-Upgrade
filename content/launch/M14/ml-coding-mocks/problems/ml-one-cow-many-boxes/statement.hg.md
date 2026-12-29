Camera ek hi cheez par kai boxes banata hai. Har cheez ka ek box rakho (kind ke hisaab se non-maximum suppression).

**`kept_boxes(boxes, scores, kinds, floor, limit, most)` likho.** `boxes` whole-number array `(n, 4)` hai, corners `x1 y1 x2 y2`; `scores` aur `kinds` mein `n` values; `limit` whole percent hai.

$$\text{overlap} = 100 \cdot \frac{\text{shared}}{\text{covered}}$$

`shared` dono boxes ke andar ka area hai, `covered` kam se kam ek ke andar ka. Sirf chhoone wale ya door wale boxes ka shared area 0.

1. `floor` se **neeche** score wale boxes hata do.
2. Baaki ko bade score se chhote mein chalo; barabar score: chhota index pehle.
3. Box rakho, jab tak uska overlap **usi kind** ke pehle **rakhe** box se `limit` se **zyada** na ho. Jo rakha nahi gaya wo kisi ko nahi hatata.
4. `most` se zyada boxes rakhe gaye hon (saari kinds milakar) to sirf pehle `most` rehte hain.

**Bache hue boxes ke indices (0 se) rakhne ke order mein return karo.** List khaali ho sakti hai. Inputs ko mat badalna.
