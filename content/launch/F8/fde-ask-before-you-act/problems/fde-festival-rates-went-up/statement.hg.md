Rule ka har price change pehle dikhao, phir theek wahi changes karo jin par haan hui.

Meenakshi ne apni dukaan ke agent se tel ke daam badhane ko kaha. Usne 1,140 rates badal diye, kuch to do baar.

`shelf` live rate sheet hai. Doosre log bhi ise badalte hain, dono steps ke beech mein bhi:

- `shelf.rows()` saari rows deta hai, har row ek dict jisme `sku`, `group` aur paise mein `price` hai. Har `sku` ek hi baar hai.
- `shelf.price(sku)` abhi ka price deta hai, ya `None` jab row ja chuki ho.
- `shelf.write(sku, price)` price badalta hai.

**Do functions likho.**

**`dry_run(shelf, rule)`** kuch nahi likhta. `rule` mein `group`, `percent` (negative bhi ho sakta hai) aur `step` hain. Theek isi group ki har row ka naya price hai `price * (100 + percent) / 100`, `step` ke sabse paas wale multiple par round karke, aadha upar jaata hai. Wo `0` ho to `step`. `{"changes": [...], "biggest": ...}` **return karo**:

- `changes`: har us row ke liye `{"sku": ..., "old": ..., "new": ...}` jiska price sach mein badlega, kisi bhi kram mein.
- `biggest`: wo `sku` jisme old aur new ka fark sabse bada hai, upar ya neeche; barabar hon to alphabet mein pehla. Kuch na badle to `None`.

**`real_run(shelf, changes)`** ko wo `changes` milte hain jin par haan hui. Har ek ke liye: price abhi bhi `old` hai to `new` likho; nahi to row ko mat chhuo. Rule dobara mat lagao, aur koi aur row mat chhuo. `{"written": [...], "skipped": [...]}` **return karo** jisme `sku` hain, kisi bhi kram mein.
