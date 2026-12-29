Jab `n` pages ki stream `B` slots ke **buffer** se shuffle hoti hai to page kahan pahunchta hai: place `p` tak bheje jaane ki chance, aur uski expected place.

Pages padhne ke order me `0` se `n - 1` numbered hain, output places bhi `0` se.

1. Pehle $\min(n, B)$ pages buffer me daalo.
2. Har aage ke page ke liye, order me: buffer ka ek slot chuno, har slot same chance se, baaki sab se independent; uska page agli output place par bhejo; naya page us slot me daalo.
3. Stream khatam hone par buffer me bache pages uniformly random order me bhejo.

Page `i` aur place `p` ke liye exact nikaalo:

- chance ki page `i` **zyada se zyada** `p` wali place par jaaye;
- page `i` ki **expected** place.

Dono ka closed form hai. $n$ aur $B$ $10^{15}$ tak jaate hain, isliye steps chalna mumkin nahi, aur $(1 - 1/B)^k$ jaisi power dhyan se nikaalni padti hai.

**`where_it_lands(n, B, i, p)` likho.** `n` aur `B` whole numbers hain; `i` aur `p` same length ke 1-D `int64` arrays. **Do 1-D float arrays return karo:** chances aur expected places, har pair `(i[k], p[k])` ka ek.
