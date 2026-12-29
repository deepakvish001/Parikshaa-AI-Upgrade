Ek power house apne program se coal wagon book karta hai. Program railway ki API ke version 4 ke liye likha gaya tha. Friday ko notice aata hai: "Version 5 chhe hafte mein live hoga. Kuch chhote sudhaar." Mr. Toppo ka ek hi sawaal hai: "Kya **hamara** program tootega, aur kahan?"

**`compare(old, new, uses)` likho.** `old` aur `new` ek call ka varnan karte hain. Har ek ke do side hain, `request` (jo hum bhejte hain) aur `answer` (jo hume milta hai), aur har side ek dict hai: field ke naam se

- `type`: `word`, `text`, `whole` ya `yesno`;
- `must`: `true` agar field bhejni hi hai (request), ya hamesha hoti hai (answer); `false` agar chhodi ja sakti hai;
- `words`: sirf type `word` ke liye, un words ki list jo wahan aa sakte hain.

`uses` mein do lists hain: purani request fields ke naam jo hamara program har call mein bhejta hai, aur purani answer fields ke naam jo wo padhta hai. Purane version ki har `must` field wo bhejta hai.

**Dono side ki har field compare karo** aur har farak ko alag se likho, ek dict mein jisme `side`, `field`, `change` aur `breaks` hain. `change` inme se ek hai:

- `added`, `removed`: field sirf naye ya sirf purane version mein hai. Uske baare mein aur kuch nahi kaha jaata.
- `type`: type badal gayi.
- `must`: `must` `false` se `true` hua. `may`: wo `true` se `false` hua.
- `words added`, `words removed`: dono type `word` hain, aur kam se kam ek word naya hai, ya hat gaya hai. Words ke order ka koi matlab nahi.

Ek field mein inme se kai ho sakte hain.

**`breaks` `true` hai agar hamara program, bina badle, is ek change ki wajah se fail ho sakta hai.** Hume ye pata hai:

- Naya version call ko mana karta hai jab koi `must` field na bheji jaaye, aur jab use aisi field, type ya word mile jise wo nahi jaanta. `word` field mein hamara program purane words mein se **koi bhi** bhej sakta hai.
- Hamara program answer ki sirf wahi fields dekhta hai jo wo padhta hai. Wo fail hota hai jab aisi field hata di jaaye, ab chhodi ja sakti ho, uski type badal jaaye, ya usme aisa word aa sakta ho jo purani list mein nahi hai.
