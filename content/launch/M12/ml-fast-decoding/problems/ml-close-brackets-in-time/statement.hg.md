Ek model token by token code likhta hai, aur text zyada se zyada `T` tokens aur lamba ho sakta hai. Jo jawab khule brackets ke saath kat jaaye wo bekaar hai. Isliye har choice se pehle hum un tokens ko rok dete hain jo brackets bigaad dein, ya bahut zyada brackets khule chhod dein.

Brackets teen kism ke hain: `()`, `[]` aur `{}`. Baaki saare characters free hain aur unse farq nahi padta. Text **ab tak sahi** hai agar har closing bracket sabse baad mein khule bracket ko band kare, aur usi kism ka ho.

`start` pehle se likha hua text hai. Wo ab tak sahi hai, aur usmein khule brackets ho sakte hain. `vocab` `V` tokens ki list hai; har token ek ya zyada characters ki string hai aur usmein kai brackets ho sakte hain, jaise `])` ya `}{`. Token number `V` khaas **end** token hai.

Step `i` par (0 se `T - 1` tak) `vocab` ka token **allowed** hai agar dono baatein sahi hon:

- uske saare characters order mein jodne ke baad text ab tak sahi ho;
- us waqt khule brackets ki ginti zyada se zyada `T - 1 - i` ho, yaani is step ke baad bache steps.

Time ka poora rule yahi hai: har khule bracket ke liye ek step gina jaata hai, chahe koi token do ek saath band kar sakta ho. End token tabhi allowed hai jab koi bracket khula na ho; use chunne par likhna ruk jaata hai.

`scores` ka shape `(T, V + 1)` hai: `scores[i, w]` step `i` par token `w` ka score hai, chahe pehle kuch bhi likha gaya ho. Har step par **sabse zyada** score wala allowed token chuno; barabar ho to sabse chhota token number.

**`write_closed(start, vocab, scores)` likho.** Barabar length ki do integer lists return karo: chune gaye token numbers (end chuna gaya ho to ant mein `V`), aur un steps mein se har ek par kitne tokens allowed the, end token ko milakar. Inputs ko mat badalna.

Input pakka karta hai ki koi na koi token hamesha allowed ho: `vocab` mein akele tokens `)`, `]` aur `}` hain, aur `start` mein zyada se zyada `T` khule brackets hain. Scores diye gaye hain, isliye yahan koi model nahi chalta.
