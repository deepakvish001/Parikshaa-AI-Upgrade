Ek builder kaagaz ki slips par crane kiraye par leta hai. Kaam lamba chale to yard nayi slip likhta hai, aur aksar wo purani ke khatam hone se pehle shuru ho jaati hai. "Humne wahi din do baar bhare hain," builder kehta hai, "aur chaar hafte ke baad long rate milna chahiye!" Tumhe saari slips milti hain aur hisaab karna hai.

**Slip** ek dict hai: `crane`, `from`, `to` aur `paid` (paise mein). Dono din kiraye ke din hain, isliye 3 June se 3 June ki slip ek din ki hai. Crane abhi bahar ho to `to` `None` hai: use `as_of` tak gino, us din samet.

**Hire.** Ek crane ki jo slips koi din share karti hain, ya ek doosre ke baad **bina kisi khaali din ke** aati hain, wo ek hi hire hain. (3 se 6 June aur 7 se 9 June ek hire hai. Slip 8 June se hoti to do hote.)

**Paid din.** `breakdowns` dicts ki list hai: `crane`, `from` aur `to`, dono din samet. Hire ke jis din crane kharab thi us din ka kuch nahi lagta. Breakdowns aapas mein overlap kar sakte hain, hire se bahar ja sakte hain, ya do hires ke beech ho sakte hain.

**Daam.** `rates[crane]` mein `day` aur `long_day` hain. Agar hire `long` din ya usse zyada ki hai, **kharab din bhi ginkar**, to uske har paid din ka `long_day` lagta hai; warna har ek ka `day`.

**`settle_hires(slips, breakdowns, rates, long, as_of)` likho.** Ek list return karo, har us crane ke liye ek dict jiski koi slip hai, `crane` ke hisaab se sorted:

- `crane`;
- `hires`: time ke kram mein, dicts jinme `from`, `to`, `paid_days` aur `paise` hon;
- `back`: is crane ki saari slips par jo bhara gaya, minus uske hires ka kharch. Builder ko abhi aur dena ho to ye zero se kam hai.
