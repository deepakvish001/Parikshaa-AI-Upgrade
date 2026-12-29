Ek audit book check karo jiski lines ek doosre se chain mein bandhi hain, aur batao us par kahan tak bharosa hai.

Ek pathology lab har kholi gayi report is file mein likhti hai. Auditor poochhta hai ki baad mein kisi ne koi line to nahi badli.

**`check_book(lines, slips, emptied, start, digest_of, seal_of)` likho.**

- `lines`: file ke kram mein, `n` hamesha badhta hai. Har ek mein `n` (uska number), `body` (ek dict), `digest`, `prev`, `seal`.
- `slips`: **kaagaz ki parchiyan**, `n` se sorted. Har ek par print ke waqt book ka aakhri `n` aur `seal` hai.
- `emptied`: un `n` ka set jinka `body` patient ne khaali karwaya. Tab wo `None` hai; baaki hisse waise hi rehte hain.

Sahi line mein

- `digest` hai `digest_of(body)`;
- `prev` pehle wali line ka `seal` hai, line 1 ke liye `start`;
- `seal` hai `seal_of(prev, n, digest)`.

In functions mein koi secret nahi: dhokha dene wala baad ki saari lines ke naye seal bhi bana sakta hai.

**Ek dict return karo:**

**`findings`**: `[n, kind]` ke pairs, line dar line, ek line ke liye is kram mein:

- `"gap"`: `n` file ki pehle wali line se ek zyada nahi (pehli line ke liye: 1 nahi).
- `"loose"`: `prev` wo `seal` nahi jo pehle wali line mein **likha hai** (pehli line ke liye: `start` nahi).
- `"seal"`: line ke apne `prev`, `n` aur `digest` se uska `seal` nahi banta.
- `"body"`: body hai, aur usse `digest` nahi banta.
- `"empty"`: body `None` hai, par `n` `emptied` mein nahi hai.

**`window`**: slip tab *milti* hai jab book mein uske `n` aur `seal` wali line ho. Sab milein to `None`. Warna `[a, b]`: `b` pehli na milne wali slip ka `n`, `a` usse pehle wali slip ke `n` se ek zyada, ya 1.

**`proven`**: us aakhri slip ka `n` jiske liye wo aur pehle ki saari slips milti hon, aur uske `n` tak kisi line par finding na ho. Aisi slip na ho to 0.
