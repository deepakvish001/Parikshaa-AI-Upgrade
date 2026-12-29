Har crane ki rental slips ko jodkar hires banao, har hire ka daam nikaalo, aur pata karo ki kitna zyada bhara gaya.

Ek builder kaagaz ki slips par crane leta hai. Nayi slip aksar purani ke khatam hone se pehle shuru hoti hai, isliye usne kuch din do baar bhare. Lambi hire ke liye use long rate bhi chahiye.

**`settle_hires(slips, breakdowns, rates, long, as_of)` likho.**

- `slips`: dicts `crane`, `from`, `to` aur `paid` (paise mein). Dono din kiraye ke hain: 3 June se 3 June ki slip ek din ki hai. Crane abhi bahar ho to `to` `None` hai: `as_of` tak gino, us din samet.
- `breakdowns`: dicts `crane`, `from` aur `to`, dono din samet. Ye aapas mein overlap kar sakte hain, hire se bahar ja sakte hain, ya hires ke beech ho sakte hain.
- `rates[crane]`: `day` aur `long_day`.

Rules:

1. Ek crane ki jo slips koi din share karti hain, ya jinke **beech koi khaali din nahi**, wo ek hire hain: 3 se 6 June aur 7 se 9 June ek hai, 3 se 6 June aur 8 se 9 June do hain.
2. Hire ke jis din crane kharab thi wo paid din nahi hai.
3. Hire `long` din ya zyada ki ho, **kharab din bhi ginkar**, to har paid din ka `long_day` lagta hai, warna `day`.

**Ek list return karo, har us crane ke liye ek dict jiski koi slip hai, `crane` ke hisaab se sorted:**

- `crane`;
- `hires`: time ke kram mein, dicts jinme `from`, `to`, `paid_days` aur `paise` hon;
- `back`: uski saari slips par jo bhara gaya, minus uske hires ka kharch; builder ko aur dena ho to zero se kam.
