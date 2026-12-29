Rental ka agent bills badalta hai: late fee, kharonch wali table ka refund. Har badlaav ke baad customer ko SMS jaata hai. Agent ke neeche ki machine purani hai aur kabhi kabhi ruk jaati hai. Ananya ne late fee do baar di, kyunki restart ke baad wo phir se jod di gayi. Joseph ko apni fee ka kabhi pata hi nahi chala. Aur ek SMS mein aisa bill tha jo kabhi sahi tha hi nahi.

**`run(store, sms, changes)` likho.** Program ise shuru mein aur har baar rukne ke baad phir se call karta hai, hamesha usi `changes` list ke saath. Machine kisi bhi `write` ya `send` ke theek baad ruk sakti hai: call apna kaam kar chuki hai, aur tumhara function bas wahin khatam ho jaata hai. Sirf `store` bachta hai.

- `store.read(key)` `key` ke neeche ki value lautata hai, ya `None`.
- `store.write({key: value, ...})` in saare pairs ko **ek saath** save karta hai, ya ek bhi nahi. Keys text hain, values JSON hain.
- Order `R-88` ka bill, poore rupees mein, `bill:R-88` key ke neeche hai. Baaki saari keys tumhari hain.
- `sms.send(key, phone, text)` `True` lautata hai, ya `False` agar line busy hai; tab kuch nahi gaya, aur ek second baad ja sakta hai. Agar SMS company `key` ko pehle se jaanti hai, to wo kuch nahi bhejti aur `True` kehti hai. Yaani ek hi key se doosra SMS kabhi nahi jaata.

Ek change `{"id": "C-1", "order": "R-88", "add": 300, "what": "late fee", "phone": "ends 41"}` hai; `add` negative ho sakta hai. Jab sab chal chuka ho:

1. Har change apne bill mein **theek ek baar** hai, list ke kram mein.
2. Har change ke liye theek ek SMS gaya hai: `R-88: late fee 300, bill 1800`. `bill` ke baad ka number **is change ke theek baad** ka bill hai, chahe SMS bahut baad mein jaaye.
3. Ek phone ke SMS changes ke kram mein jaate hain. Line busy ho to ye SMS aur **usi phone** ke baad wale saare SMS `run` ki agli call ke liye chhod do. Is call mein unhe dobara try mat karo.
4. Jab karne ko kuch nahi bacha, to `run` na koi `write` karta hai na koi `send`.
