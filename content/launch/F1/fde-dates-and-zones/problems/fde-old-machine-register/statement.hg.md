Aisi dates padho jinme saal **do digit** mein likha hai, aur har ek ki sahi century dhoondho.

Ek crane rental company apna kaagaz ka register tumhare system mein la rahi hai. Kuch machines lagbhag sau saal purani hain, kuch pichhle mahine aayi. Dates din, mahina, saal ke kram mein hain: `14/08/98`.

**`read_register(today, machines)` likho.** `today` import ka din hai, text jaise `2026-12-29`. Har machine ek dict hai: `id`, `bought` aur `insured_until`, jo us machine ke liye `None` hai jiska insurance kabhi hua hi nahi.

- Koi machine `today` ke baad nahi kharidi gayi. Isliye `bought` in do digit wali **sabse nayi** date hai jo `today` ke baad ki nahi hai.
- Koi insurance machine kharidne se pehle khatam nahi hua. Isliye `insured_until` in do digit wali **sabse purani** date hai jo `bought` se pehle ki nahi hai.
- Chaar digit mein likha saal jaisa likha hai waisa hi hai.

**Ek list return karo jisme har machine ka ek dict ho, usi kram mein:** `id`, `bought` aur `insured_until` (`YYYY-MM-DD` mein, ya `None`), aur `insured`: `True`, agar insurance `today` ko bhi chal raha hai, uske aakhri din samet.
