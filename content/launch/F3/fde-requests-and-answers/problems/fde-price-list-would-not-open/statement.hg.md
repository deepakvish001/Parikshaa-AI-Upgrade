Ek property portal har subah builder ki price list laata hai. Status hamesha `200` hota hai, par kisi kisi din program "not valid JSON" kehkar ruk jaata hai, aur portal ka support builder ko bas itna hi bata paata hai. Builder kehta hai: "Ye batao ki tumhe mila **kya**."

**`open_answer(body, length)` likho.** `body` wo text hai jo aaya. `length` UTF-8 mein un **bytes** ki ginti hai jo builder ke system ne pehle se batayi thi, ya `None` agar kuch nahi bataya. Ye niyam kram se dekho; jo pehla lage wahi faisla karta hai:

1. `length` di gayi hai aur `body` mein UTF-8 ke bytes usse kam hain: `{"kind": "cut", "got": got, "of": length}`, jismein `got` aaye hue bytes ki ginti hai.
2. Ab body saaf karo: agar wo byte order mark `\ufeff` se shuru hoti hai to wo ek character hatao; phir dono siron se white space hatao. Kuch na bacha: `{"kind": "empty"}`.
3. Wo `<` se shuru hoti hai: `{"kind": "page", "title": title}`. Title pehle `<title>` aur uske baad wale `</title>` ke beech ka text hai, dono chhote ya bade letters mein ho sakte hain; lagataar white space ek space ban jaata hai aur siron par kuch nahi rehta. Koi nishaan na ho ya text khaali ho to title `None` hai.
4. Wo sahi JSON hai, aur value object ya list hai: `{"kind": "data", "data": value}`.
5. Wo sahi JSON hai, aur value ek **text** hai: builder ka ek purana gateway jawab ko doosri baar pack karta hai. Us text ko ek baar aur JSON ki tarah kholo. Agar object ya list mile to wo rule 4 jaisa `data` hai.
6. Baaki sab, akela number ya `null` bhi: `{"kind": "broken", "start": start}`, jismein `start` saaf body ke pehle 30 characters hain.
