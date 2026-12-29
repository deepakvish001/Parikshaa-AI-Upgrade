Bina history wale naye member ko damped average se `k` best kitaabein do. Sade average mein ek 5-star rating wali kitaab sau ratings aur 4.8 average wali ko hara deti.

Har kitaab ko pehle `m` **kaalpanik ratings** milti hain, har ek poori library ke average ke barabar:

$$\text{score}(b) = \frac{\text{sum}_b + m \cdot \mu}{\text{count}_b + m}$$

$\text{sum}_b$ aur $\text{count}_b$ kitaab $b$ ki asli ratings ka jod aur ginti, aur $\mu$ **log ki saari ratings** ka average, har rating ka ek vote. $\text{count}_b + m$ 0 ho to score $\mu$.

**`first_shelf(book, stars, n_books, m, k)` likho.** `book` aur `stars` barabar lambai ke 1-D integer arrays: rating `r` ne kitaab `book[r]` ko `stars[r]` diye. Kitaabein `0` se `n_books - 1`; kuch ki koi rating nahi, wo bhi dikh sakti hain.

Har score 9 decimals tak round karo. Sabse bade rounded scores wali **`k` kitaabon ke indexes**, best pehle, **aur wo scores return karo**. Barabar scores mein chhota index pehle.
