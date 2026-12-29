Tyohaar se pehle Meenakshi ne apni wholesale dukaan ke agent se kaha: "Tel 2 percent badha do." Uske dimaag mein 40 tins the. Agent ne 1,140 rates badal diye, kuch to do baar. Ab wo har badlaav **pehle** dekhna chahti hai, aur phir theek wahi badlaav chahti hai, koi aur nahi.

`shelf` live rate sheet hai. Usme doosre log bhi kaam karte hain, dono steps ke beech mein bhi:

- `shelf.rows()` saari rows deta hai, har row ek dict jisme `sku`, `group` aur paise mein `price` hai. Har `sku` ek hi baar hai.
- `shelf.price(sku)` abhi ka price deta hai, ya `None` jab row ja chuki ho.
- `shelf.write(sku, price)` price badalta hai.

**Do functions likho.**

`dry_run(shelf, rule)` kuch nahi likhta. `rule` mein `group`, `percent` (negative bhi ho sakta hai) aur `step` hain. Theek isi group ki har row ke liye naya price hai `price * (100 + percent) / 100`, `step` ke sabse paas wale multiple par round karke, aadha upar jaata hai; wo `0` ho to `step`. `{"changes": [...], "biggest": ...}` return karo:

- `changes` mein har us row ke liye `{"sku": ..., "old": ..., "new": ...}` hai jiska price sach mein badlega, kisi bhi kram mein;
- `biggest` wo `sku` hai jisme old aur new ka fark sabse bada hai, upar ya neeche; barabar hon to alphabet mein pehle aane wala `sku`. Kuch na badle to ye `None` hai.

`real_run(shelf, changes)` ko wo `changes` milte hain jo Meenakshi ne dekhe aur maane. Har ek ke liye: price abhi bhi `old` hai to `new` likho; nahi to row ko mat chhuo. `{"written": [...], "skipped": [...]}` return karo jisme `sku` hain, kisi bhi kram mein. Rule dobara mat lagao, aur koi aisi row mat chhuo jo usne nahi dekhi.
