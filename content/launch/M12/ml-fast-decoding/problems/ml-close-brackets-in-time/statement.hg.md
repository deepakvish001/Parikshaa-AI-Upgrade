Code token dar token likho, har us token ko rokte hue jo brackets tode ya itne khule chhod de ki time me band na ho sakein.

Text zyada se zyada `T` tokens lamba ho sakta hai. Teen tarah ke brackets hain: `()`, `[]` aur `{}`. Baaki saare characters free hain. Text **ab tak sahi** hai agar har closing bracket sabse aakhri khule bracket ko band kare, aur same type ka ho.

`start` pehle se likha text hai; wo ab tak sahi hai aur usme khule brackets ho sakte hain. `vocab` `V` tokens ki list hai; har ek ek ya zyada characters ki string hai aur usme kai brackets ho sakte hain, jaise `])` ya `}{`. Token number `V` khaas **end** token hai.

Step `i` (0 se `T - 1`) par `vocab` ka token **allowed** hai jab dono sach hon:

- uske saare characters order me jodne ke baad text ab tak sahi ho;
- tab khule brackets zyada se zyada `T - 1 - i` hon, yaani is step ke baad bache steps.

Time ka poora rule yahi hai: har khule bracket ke liye ek step ginte hain, chahe koi token do ek saath band kar sake. End token tabhi allowed hai jab koi bracket khula na ho; use chunne par likhna ruk jaata hai.

`scores` ki shape `(T, V + 1)` hai: `scores[i, w]` step `i` par token `w` ka score hai, pehle kuch bhi likha ho. Har step par sabse **zyada** score wala allowed token chuno; tie par sabse chhota token number.

**`write_closed(start, vocab, scores)` likho.** Same length ki do integer lists return karo: chune token numbers (end chuna ho to ant me `V`), aur har step par kitne tokens allowed the, end token samet. Inputs ko mat badalna.

Koi na koi token hamesha allowed hai: `vocab` me akele tokens `)`, `]` aur `}` hain, aur `start` me zyada se zyada `T` khule brackets hain.
