Ek pathology lab har kholi gayi report ko ek audit book mein likhti hai, jo ek saadi file hai. Auditor poochhta hai: "Mujhe kaise pata ki uske baad kisi ne koi line nahi badli?" Isliye har line apne se pehli line se bandhi hai.

Ek line mein `n` (uska number), `body` (ek dict: kaun, kya, kab), `digest`, `prev` aur `seal` hain. Jab line likhi jaati hai to

- uska `digest` hai `digest_of(body)`;
- uska `prev` pehle wali line ka `seal` hai; line 1 ke liye wo `start` hai;
- uska `seal` hai `seal_of(prev, n, digest)`.

Dono functions tumhe diye gaye hain. Unmein koi secret nahi hai, isliye jo file mein likh sakta hai wo apne badlaav ke baad ki har line ke naye seal bhi nikaal sakta hai. Isi liye lab head kabhi kabhi aakhri `n` aur `seal` ek **kaagaz ki parchi** par print karte hain.

Kabhi kabhi koi patient keh sakta hai ki uske baare mein ek line khaali kar di jaaye. Tab uska `body` `None` ho jaata hai, baaki hisse waise hi rehte hain, aur uska `n` `emptied` ki list mein jaata hai.

**`check_book(lines, slips, emptied, start, digest_of, seal_of)` likho.** Lines file ke kram mein hain, `n` hamesha badhta hai. Slips `n` se sorted hain. `emptied` ek set hai. Ek dict return karo:

**`findings`**: `[n, kind]` ke pairs, line dar line, aur ek line ke liye is kram mein:

- `"gap"`: `n` file ki pehle wali line ke `n` se ek zyada nahi hai; pehli line ke liye `n` 1 nahi hai.
- `"loose"`: `prev` wo `seal` nahi hai jo pehle wali line mein **likha hai**; pehli line ke liye `start` nahi hai.
- `"seal"`: line ke apne `prev`, `n` aur `digest` se uska `seal` nahi banta.
- `"body"`: body hai, aur usse `digest` nahi banta.
- `"empty"`: body `None` hai, par `n` `emptied` mein nahi hai.

**`window`**: ek slip tab *milti* hai jab book mein uske `n` wali line ho aur us line ka `seal` wahi ho jo kaagaz par hai. Saari slips milein to `window` `None` hai. Warna wo `[a, b]` hai: `b` pehli na milne wali slip ka `n`, aur `a` usse pehle wali slip ke `n` se ek zyada, ya 1. Book isi ke beech kahin dobara likhi gayi.

**`proven`**: auditor book par kahan tak bharosa kar sakta hai: us aakhri slip ka `n` jiske liye ye slip aur isse pehle ki saari slips milti hon, aur uske `n` tak ki kisi line par koi finding na ho. Aisi koi slip na ho to 0.
