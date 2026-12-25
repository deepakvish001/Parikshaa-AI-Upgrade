Ek dukaan bill ke templates banati hai. Template ki kuch entries pehle se bhari hoti hain, kuch **khaali** hoti hain aur bill banate waqt bharti hain. Khaali jagah ek special value `HOLE` hai, jo program ne pehle se banayi hai.

**Function `partial(fn, ...preset)` likho.** Ye ek naya function lautata hai. Jab us function ko `later` arguments ke saath call kiya jaaye:

- `preset` ka har `HOLE`, left se right, `later` ki agli bina use hui value se badalta hai.
- Jis `HOLE` ke liye koi value na bache, wo `undefined` ban jaata hai.
- `later` ki jo values ab bhi bachi hain, wo ant mein jud jaati hain.
- `fn` is argument list ke saath call hota hai, aur uska result lautaya jaata hai.

Template **kai baar use hota hai** aur waisa hi rehna chahiye. Ek template se doosra template bhi ban sakta hai.

Dukaan ka base function mile hue arguments ki list lautata hai, aur program use print karta hai.
