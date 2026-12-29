Tay karo ki app model ki reply ka kya kare: dikhaye, model se dobara poochhe, ya chat kisi insaan ko de.

Airline ki chat un passengers ki madad karti hai jinke bag kho gaye hain. Kal raat model ki har call "chal gayi", phir bhi kuch passengers ko khaali bubble dikha, aur ek ko mila "I can't help with medicine".

**`sort_reply(reply, phrases)` likho.** `reply` ek dict hai:

- `"stop"`: `"end"` ya `"refused"`;
- `"text"`: text; wo gayab ya `None` bhi ho sakta hai.

Jo rule pehle fit ho, usse **return karo**:

1. `stop` `"refused"` hai: `{"do": "person"}`, chahe kuch text ho.
2. Text gayab hai, `None` hai, ya usme kisi bhi script ka koi letter ya digit nahi hai: `{"do": "again"}`.
3. **Pehle sentence** mein `phrases` mein se koi ek hai: `{"do": "person"}`. Model ne pyaar se mana kiya hai.
4. Warna: `{"do": "show", "text": ...}`, text ke dono siron ki white space hata kar.

**Pehla sentence** us pehle character se shuru hota hai jo white space nahi hai. Wo pehle `.`, `!`, `?` ya line break se theek pehle khatam hota hai, ya text ke ant par. Baad ke sentence mein phrase ho to fark nahi padta.

Phrase kisi lambe word ke andar bhi ho sakta hai. Capital letters se fark nahi padta, aur mudaa hua `’` `'` ke barabar hai. Jo text return karo, usme capitals aur nishaan jaise hain waise rahenge.
