Indore ke ek school ki Class 7B me Verma sir blackboards par lambe maths expressions likhte hain. Lunch break ke baad monitor dekhti hai ki kisi ne numbers mita diye hain, aur kuch boards par bache hue brackets galat dikhte hain. Ab sirf brackets maayne rakhte hain.

Brackets ki ek line **balanced** hai agar har `(` apne baad ke ek `)` se mil sake, har `)` apne pehle ke ek `(` se, aur jode ek doosre ko kaatein nahi. Jaise `(())()` balanced hai, par `())(` nahi.

Monitor kisi bracket ko **dobara bana** sakti hai taaki wo doosri taraf mude:

- `(` ko `)` banane me `a` seconds lagte hain;
- `)` ko `(` banane me `b` seconds lagte hain.

Wo brackets jod ya hata nahi sakti, sirf palat sakti hai.

`t` blackboards hain. **Har board ke liye wo sabse kam kul samay print karo jo uske brackets ko balanced bana de**, ya `-1` agar kitna bhi dobara banana ye na kar sake. Jo board pehle se balanced hai use `0` seconds chahiye.

Ek function `minRedrawTime(s, a, b)` likho (Python aur C me: `min_redraw_time`) jo ek board ka jawab lautaye.

Saari strings milkar `8 · 10^5` tak brackets rakhti hain, aur jawab `4 · 10^{14}` tak ja sakta hai: 64-bit integers lo (C++ aur C me `long long`, Java me `long`). Har `()` ko tab tak baar-baar mitaana jab tak koi na bache, gehri nesting par bahut dheema hai.
