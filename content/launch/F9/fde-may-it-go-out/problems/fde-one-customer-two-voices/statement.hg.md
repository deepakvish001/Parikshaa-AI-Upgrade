Surat ki ek food delivery apne thode se customers ko complaint sorter ka version 2 deti hai. Version 2 pehla reply bhi likhta hai, isliye uske customers ko alag awaaz sunai deti hai. Tuesday ko desk se Jignesh ka call aata hai: "Mrs Irani ne ek hi dinner ke baare mein do baar likha aur do alag awaazein mili. Jab hum 10 se 20 percent par gaye, to kuch log jinke paas version 2 tha, wapas purane par aa gaye. Aur hamari apni team ka Paresh, jise hamesha version 2 dikhna chahiye, apne phone par purana dekhta hai."

Ye tay hua tha. **`which_sorter(message, plan)` ko theek karo** taaki wo isi par chale. Message aisa hai: `{"id": "M-809", "customer": "C-1358", "share": 1000}`; `share` us waqt ka hissa hai, **percent ke sauvein hisse** mein: 1000 matlab 10 percent, 10000 matlab sab log. `plan` mein `release` (ek text), `always_new` aur `always_old` (customer IDs) hain. `"new"` ya `"old"` return karo:

1. App, phone desk aur haath se likhi lists ID ko alag alag likhti hain: `C-1358`, `c-1358`, ` C-1358 `. Sab ek hi customer hain. ID ko bahar ke spaces hatakar aur **capital letters** mein compare aur use karo.
2. Bina customer ka message (`null`) `"old"` par jaata hai.
3. `always_old` wale customer ko `"old"` milta hai, chahe ID `always_new` mein bhi ho. Warna `always_new` wale customer ko `"new"`.
4. Baaki har ek ka 0 se 9999 tak ek pakka number hai: `release:ID` text ka SHA-256 (jaise `sorter-2:C-1358`), uske pehle 8 hex digits ek poore number ki tarah, modulo 10000. Jawab `"new"` hai jab ye number `share` se **chhota** ho.

Jo program tumhe milta hai wo chalta hai, par in sab baaton par nahi.
