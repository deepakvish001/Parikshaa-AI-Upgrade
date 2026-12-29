Travel desk par ek model booking form bharta hai. JSON aaram se padha jaata hai, par airline ke system ne aaj 30 bookings lauta di: `"two"` travellers, 40 seats, aur `"cheap"` naam ki class. Desk ko har galti form bhejne se **pehle** dekhni hai.

**`check_request(request, fields)` likho.** `request` wo dict hai jo model ne likha. `fields` desk ki fields ki list hai. Har ek mein `name`, `type` (`text`, `whole` ya `yesno`), `required` (true ya false), aur kabhi `min`, `max` (`whole` ke liye) ya `allowed` (`text` ke liye) hota hai.

Dicts ki list return karo: `{"field": ..., "problem": ...}`. Fields ko `fields` ke kram mein dekho, aur har ek ki **pehli** problem batao jo us par baithti hai:

1. `missing`: field `request` mein nahi hai, ya `None` hai, ya aisa text hai jisme sirf spaces ya tabs hain. Agar field `required` nahi hai to ye theek hai aur kuch nahi batana.
2. `wrong type`: `text` string hona chahiye, `whole` poora number (`2`, par `2.0` ya `"2"` nahi), `yesno` `True` ya `False`. `True` poora number nahi hai.
3. `out of range`: `min` se chhota ya `max` se bada. Dono limits khud chalti hain.
4. `not allowed`: text `allowed` mein nahi hai, akshar ba akshar.

Unke baad `request` ki har us key ke liye jo `fields` mein nahi hai, `unknown field` batao, alphabetical order mein.
