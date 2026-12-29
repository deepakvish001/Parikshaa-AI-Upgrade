**`which_sorter(message, plan)` ko theek karo** taaki wo har message ke liye neeche ke chaar rules se purana ya naya complaint sorter chune. Jo program tumhe milta hai wo chalta hai, par saare rules nahi maanta.

Ek food delivery apne thode se customers ko version 2 deti hai. Desk teen galtiyan batata hai:

- Mrs Irani ne ek hi dinner ke baare mein do baar likha aur do alag versions mile.
- Jab share badha, to kuch log jinke paas version 2 tha, wapas purane par aa gaye.
- Apni team ke Paresh ko hamesha version 2 dikhna chahiye, par use phone par purana dikhta hai.

Message aisa hai: `{"id": "M-809", "customer": "C-1358", "share": 1000}`. `share` us waqt ka hissa hai, **percent ke sauvein hisse** mein: 1000 matlab 10 percent, 10000 matlab sab log.

`plan` mein `release` (ek text), `always_new` aur `always_old` (customer IDs ki lists) hain.

1. Wahi ID `C-1358`, `c-1358` ya ` C-1358 ` likhi ho sakti hai, messages mein aur dono lists mein. Use bahar ke spaces hatakar aur **capital letters** mein compare aur use karo.
2. Bina customer ka message (`null`) `"old"` par jaata hai.
3. `always_old` wale customer ko `"old"` milta hai, chahe ID `always_new` mein bhi ho. Warna `always_new` wale customer ko `"new"`.
4. Baaki har ek ka 0 se 9999 tak ek pakka number hai. `release:ID` text ka SHA-256 lo (jaise `sorter-2:C-1358`), uske pehle 8 hex digits ko ek poora number padho, aur uska modulo 10000 lo. Jawab `"new"` hai jab ye number `share` se **chhota** ho, warna `"old"`.

**`"new"` ya `"old"` return karo.**
