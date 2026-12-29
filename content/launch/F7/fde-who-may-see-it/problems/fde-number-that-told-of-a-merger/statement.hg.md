**`page(engine, person, size, after, cap)` likho: search results ka ek page banao jo un files ke baare mein kuch na bataye jo person nahi khol sakta.**

Ek law firm mein trainee ko ek hit, saari mili files ki ginti, aur khaali agle page ka link dikha. Sirf numbers se use pata chal gaya ki merger ki taiyaari hai. **Jo bhi return ho, wo un files par nirbhar nahi hona chahiye jo person nahi khol sakta.**

`engine` ek tay sawaal ke liye poori firm mein search karta hai:

- `engine.batch(start)` jagah `start` se 10 tak hits deta hai, jagah 0 se ginti hai. Hit hai `{"id", "score", "readers"}`. Zyada score pehle; score barabar ho to chhoti `id` (text ki tarah). 10 se kam hits, ya ek bhi nahi, matlab ant.
- `engine.total()` poori firm ke hits ki ginti deta hai.

Person `{"name", "groups"}` hai aur file tab khol sakta hai jab `readers` mein uska naam ho ya uska koi ek group.

**`{"hits": [...], "count": ..., "next": ...}` return karo:**

- `hits`: agli `size` files jo person khol sakta hai, `[id, score]` ke jode, engine ke kram mein. `after` `None` ho to sabse upar se shuru karo. Warna `after` pichhle page ka `next` hai, aur page us pehli khulne laayak file se shuru hota hai jo kram mein **us jagah ke baad** hai.
- `next`: `None` jab aage aisi koi file nahi jo wo khol sakta hai. Warna **is page ke aakhri hit** ka joda `[id, score]`.
- `count`: poore result mein se kitni files wo khol sakta hai, sirf is page se aage ki nahi. `cap` ya zyada hon to `cap` return karo (page `cap or more` dikhata hai).

Pages ke beech files aur rights badalte hain. `after` wali file ab tak band ya delete ho chuki ho sakti hai; agla page phir bhi usi jagah se aage badhna chahiye.
