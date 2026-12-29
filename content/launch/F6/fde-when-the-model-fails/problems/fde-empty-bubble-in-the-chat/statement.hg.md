Ek airline ki chat un passengers ki madad karti hai jinke bag kho gaye hain. Kal raat model ki har call "chal gayi", phir bhi passengers ne screenshot bheje: ek ko khaali bubble dikha, ek ko sirf `...`, aur jis aadmi ki insulin bag mein thi use mila "I can't help with medicine". Reply aa jaana abhi jawab nahi hai.

**`sort_reply(reply, phrases)` likho.** `reply` ek dict hai. `"stop"` ya to `"end"` hai ya `"refused"`. `"text"` mein text hai, par wo gayab ya `None` bhi ho sakta hai. Ye rules kram se dekho; jo pehla fit ho wahi tay karta hai:

1. `stop` `"refused"` hai: `{"do": "person"}` return karo, chahe kuch text ho. Bag desk ka ek insaan aage sambhalta hai.
2. Text gayab hai, `None` hai, ya usme kisi bhi script ka koi letter ya digit nahi hai: `{"do": "again"}` return karo. App model se ek baar aur poochhega.
3. **Pehle sentence** mein `phrases` mein se koi ek hai: `{"do": "person"}` return karo. Model ne pyaar se mana kiya hai.
4. Warna `{"do": "show", "text": ...}` return karo, text ke dono siron ki white space hata kar.

Pehla sentence us pehle character se shuru hota hai jo white space nahi hai, aur pehle `.`, `!`, `?` ya line break se theek pehle khatam hota hai, ya text ke ant par. Phrase dhoondhte waqt capital letters se fark nahi padta, aur mudaa hua `’` jo models aksar likhte hain, `'` ke barabar hai. Jo text return karo, usme capitals aur nishaan jaise hain waise rahenge.

Baad ke sentence mein aisa phrase ho to theek hai: "Your bag is in Pune. I can't say when it will fly." ek achha aur sachcha jawab hai.
