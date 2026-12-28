Archive memory mein shuffle karne ke liye bahut bada hai, isliye pages ek stream ki tarah padhe jaate hain aur `B` slots ke ek **buffer** mein milaaye jaate hain. Stream mein `n` pages hain, padhne ke kram mein `0` se `n - 1` tak numbered. Output ki jagah bhi `0` se gini jaati hain.

1. Pehle $\min(n, B)$ pages buffer mein rakho.
2. Har agle page ke liye, kram se: buffer ka ek slot chuno, har slot barabar chance se, baaki sab se independent; uska page agli output jagah par bhejo; naya page us slot mein rakho.
3. Stream khatam hone par buffer mein bache pages ek uniformly random kram mein bhejo.

Page `i` aur jagah `p` ke liye theek theek nikalo:

- chance ki page `i` **zyada se zyada** `p` jagah par bheja jaata hai;
- page `i` ki **expected** jagah.

Dono ka closed form hai. $n$ aur $B$ $10^{15}$ tak jaate hain, isliye steps mein chalna mumkin nahi, aur $(1 - 1/B)^k$ jaisi power dhyaan se nikalni hogi.

**`where_it_lands(n, B, i, p)` likho.** `n` aur `B` poore numbers hain; `i` aur `p` same lambai ke 1-D `int64` arrays hain. Do 1-D float arrays return karo: chances aur expected jagah, har pair `(i[k], p[k])` ke liye ek.
