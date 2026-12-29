Price list request ka jawab kholo, ya theek batao ki uski jagah kya aaya.

Property portal har subah builder ki price list laata hai. Status hamesha `200` hota hai, par kisi kisi din program "not valid JSON" kehkar ruk jaata hai. Builder kehta hai: "Ye batao ki tumhe mila **kya**."

**`open_answer(body, length)` likho.** `body` wo text hai jo aaya. `length` UTF-8 mein un **bytes** ki ginti hai jo builder ke system ne pehle se batayi, ya `None` agar kuch nahi bataya. **Jo niyam pehle lage uska dict return karo:**

1. `length` di gayi hai aur `body` mein UTF-8 ke bytes usse kam hain: `{"kind": "cut", "got": got, "of": length}`, jismein `got` aaye hue bytes ki ginti hai.
2. Ab body saaf karo: shuru ka ek byte order mark `\ufeff` hatao, phir dono siron se white space. Kuch na bacha: `{"kind": "empty"}`.
3. Wo `<` se shuru hoti hai: `{"kind": "page", "title": title}`. Title pehle `<title>` aur uske baad wale `</title>` ke beech ka text hai, dono chhote ya bade letters mein. Lagataar white space ko ek space banao, siron par kuch nahi. Koi nishaan na ho ya text khaali ho to title `None` hai.
4. Wo sahi JSON hai, object ya list: `{"kind": "data", "data": value}`.
5. Wo sahi JSON hai, aur value ek **text** hai: ek purana gateway jawab ko do baar pack karta hai. Us text ko ek baar aur JSON ki tarah kholo. Object ya list mile to wo rule 4 jaisa `data` hai.
6. Baaki sab, akela number ya `null` bhi: `{"kind": "broken", "start": start}`, jismein `start` saaf body ke pehle 30 characters hain.
