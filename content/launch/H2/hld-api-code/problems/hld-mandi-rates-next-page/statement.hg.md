**Ek function `page(rows, size, cursor)` likho jo mandi ki rate list ka ek page lautaye, taaki reader ko koi row dobara na dikhe aur jo row poore samay wahan thi wo na chhoote, chaahe do pages ke beech doosri rows aati-jaati rahein.**

- `rows` table ki abhi ki haalat hai: pairs `(id, price)` ki list, kisi khaas kram me nahi. Kisi bhi do rows ka `id` ek nahi hota, row ka price kabhi nahi badalta, aur delete hui row ka `id` phir kabhi kaam nahi aata.
- `size` batata hai ki ek page par zyada se zyada kitni rows aati hain.
- `cursor` pehle page ke liye `None` hai. Baad ke page ke liye ye wahi cursor hai jo tumne pichhle page ke saath lautaya tha.

**List ka kram:** zyada price pehle. Barabar price me chhota `id` pehle.

**Page:** pehla page list ke sabse upar se shuru hota hai. Baad ka page, isi kram me, pichhle page ki aakhri row ki jagah ke theek baad se shuru hota hai. Wo row is beech delete ho chuki ho sakti hai; uski jagah phir bhi maani jaati hai. Us jagah se upar judi row is reader ko nahi dikhti, aur neeche judi row dikhti hai.

Ek pair `(ids, next_cursor)` lautao:

- `ids` page ki ids ki list hai, kram me. Isme `size` ids hoti hain, aur kam tabhi jab aur rows bachi na hon; ye khaali bhi ho sakti hai.
- `next_cursor` `None` hai jab `rows` ki koi row is page ke baad nahi aati. Warna ye zyada se zyada 40 characters ki string hai, aur usme kya ho ye tum chunte ho.

Function ko do calls ke beech kuch yaad nahi rakhna hai: kai readers ek hi samay par ise use karte hain.

**Java, C++ aur JavaScript me.**

- Java: `page` class `Rates` ka static method hai. `rows` ek `List<Row>` hai jisme `row.id()` aur `row.price()` hain; `Page` lautao.
- C++: `rows` ek `vector<Row>` hai jisme `row.id` aur `row.price` hain; `Page` lautao, `{ids, next_cursor}`.
- JavaScript: `rows` ek array hai, jiska har item pair `[id, price]` hai; array `[ids, nextCursor]` lautao.
- `None` ki jagah cursor Java aur JavaScript me `null` hai, aur C++ me `nullopt`.
