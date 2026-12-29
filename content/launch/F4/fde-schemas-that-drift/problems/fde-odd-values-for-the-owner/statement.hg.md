Sheet ke har column mein wo cells gino jo uske type mein nahi baithte, aur kuch examples do.

Ek jewellery company ke karkhanon ki sheets mein type ki galtiyan hain. Maalkin ko 9,000 cells ki list nahi, phone par sunane ke liye **kuch asli examples** chahiye.

**`odd_values(types, rows)` likho.** `types` ek dict hai, column se uske tay type tak. `rows` dicts ki list hai, column se cell tak, text ya `null`.

Cells siron ke spaces ke bina padho. Jo cell hai hi nahi, `null` hai ya sirf spaces hai, wo **khaali** hai aur kisi ginti mein nahi aata. Baaki har cell bhara hua hai, aur **ajeeb** (odd) hai agar apne type mein nahi baithta:

- `whole`: digits `0` se `9`, aage zyada se zyada ek `-`.
- `decimal`: ek `whole`, ya `whole`, `.` aur ek ya zyada digits.
- `date`: theek das characters `YYYY-MM-DD`, aur aisa din jo hota hai.
- `yesno`: `yes`, `no`, `y` ya `n`, chhote ya bade letters mein.

**`[column, filled, odd, examples]` ki list return karo**, har us column ke liye ek jisme kam se kam ek ajeeb cell hai:

- `filled` aur `odd`: kitne cells bhare hain, aur kitne ajeeb;
- `examples`: pehle teen **alag alag** ajeeb cells, rows ke kram mein.

Sabse zyada ajeeb cells pehle, phir column ke naam alphabetical kram mein. Jo columns `types` mein nahi, unhe chhod do.
