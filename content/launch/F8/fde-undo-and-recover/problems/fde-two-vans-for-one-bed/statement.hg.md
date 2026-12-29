Model ki tool call chalao, jab tak wahi cheez is request ke liye pehle se ho na chuki ho.

Ek customer ke ghar usi bed ke liye do van aa gayi: restart ke baad model ne wahi step thode alag shabdon mein phir se likh diya tha.

**`do_once(book, desk, cards, request, call)` likho.**

- `call`: `{"id": "c-7", "tool": "book_van", "args": {...}}`. Model jab bhi call likhta hai, `id` naya hota hai.
- `cards[tool]` batata hai ki args ko kaise padhna hai: `{"same": ["order", "leg"], "free": ["note"]}`. `same` fields batate hain ki **kaunsi cheez** hai. `free` fields sirf shabd hain. Baaki saare args uski **details** hain. Jo field nahi hai use `None` maano, teeno groups mein.
- `request`: customer ki request ka ID. Doosri request mein wahi cheez dobara ho sakti hai.
- `desk.call(tool, args)` use sach mein karta hai, aur `{"ok": True, "ref": "D-1"}` ya `{"ok": False, "why": "..."}` lautata hai.
- `book`: ek dict jise tum jaise chaaho bharo. Har call ke baad wo **JSON ki tarah** disk par likha aur phir padha jaata hai.

Do calls ka matlab ek hi cheez hai agar request, tool aur saare `same` fields ki values barabar hon.

1. Jis tool ka card nahi hai wo sirf padhta hai: hamesha desk ko call karo aur **uska jawab return karo**.
2. Cheez abhi hui nahi hai: desk ko call karo aur **uska jawab return karo**. Sirf `ok` true wala jawab "ho gaya" gina jaata hai.
3. Cheez ho chuki hai, **wahi details**: call mat karo. **Tab ka jawab return karo.**
4. Cheez ho chuki hai, **doosri details**: call mat karo. `{"ok": False, "why": "done before", "first": {...}}` **return karo**, jahan `first` mein us call ke args hain jisne ye kiya tha, jaise ke taise.
