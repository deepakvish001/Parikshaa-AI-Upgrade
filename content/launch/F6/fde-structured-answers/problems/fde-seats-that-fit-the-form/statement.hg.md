Model ki booking request ko fields ki list se check karo aur har galti batao.

Travel desk par ek model booking form bharta hai. Airline ke system ne aaj 30 bookings lauta di: `"two"` travellers, 40 seats, aur `"cheap"` naam ki class.

**`check_request(request, fields)` likho.** `request` wo dict hai jo model ne likha. `fields` mein har ek ka `name`, `type` (`text`, `whole` ya `yesno`), `required` (true ya false), aur kabhi `min`, `max` (`whole` ke liye) ya `allowed` (`text` ke liye) hota hai.

Har field ki sirf **pehli** problem batao jo us par baithti hai:

1. `missing`: field `request` mein nahi hai, ya `None` hai, ya khaali text hai, ya aisa text jisme sirf spaces ya tabs hain. Field `required` nahi hai to ye theek hai aur kuch nahi batana.
2. `wrong type`: `text` string hona chahiye, `whole` poora number (`2`, par `2.0` ya `"2"` nahi), `yesno` `True` ya `False`. `True` poora number nahi hai.
3. `out of range`: `min` se chhota ya `max` se bada. Dono limits khud chalti hain.
4. `not allowed`: text `allowed` mein nahi hai, akshar ba akshar.

**Dicts ki list return karo, `{"field": ..., "problem": ...}`**, `fields` ke kram mein. Unke baad `request` ki har us key ke liye jo `fields` mein nahi hai, `unknown field` batao, alphabetical order mein.
