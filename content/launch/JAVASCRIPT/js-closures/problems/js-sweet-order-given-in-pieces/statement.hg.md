Diwali se pehle ek mithai ki dukaan phone par order leti hai. Ek order ko `k` numbers chahiye, par caller unhe tukdon mein dete hain: ek baar mein zero, ek ya kai.

**Function `curry(fn)` likho.** Maano `k = fn.length`, yaani `fn` ke parameters ki ginti. `curry(fn)` ek function lautata hai jo kai calls mein arguments jama karta hai:

- Ek call kitne bhi arguments de sakti hai, zero bhi.
- Jab tak `k` se kam arguments jama hain, call ek naya function lautati hai jo baaki ka intezaar karta hai.
- Jaise hi `k` ya zyada jama ho jaayein, call `fn` ko un sab ke saath chalati hai, usi order mein jisme wo aaye, aur uska result lautati hai.

Intezaar karta function **kai baar use ho sakta hai**. Use karne se wo badalna nahi chahiye.

Program intezaar karte functions ko ek list mein rakhta hai. Curried function number `0` hai, aur har naye intezaar karte function ko agla number milta hai.
