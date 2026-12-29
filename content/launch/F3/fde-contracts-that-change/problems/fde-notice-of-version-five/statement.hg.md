Ek API call ke do versions compare karo, har farak likho, aur batao ki kaunse hamare program ko tod sakte hain.

Railway "kuch chhote sudhaar" ke saath naya version la rahi hai. Ek power house purane version ke liye likhe program se coal wagon book karta hai.

**`compare(old, new, uses)` likho.** `old` aur `new` dono ke do side hain, `request` (jo hum bhejte hain) aur `answer` (jo hume milta hai). Har side ek dict hai: field ke naam se

- `type`: `word`, `text`, `whole` ya `yesno`;
- `must`: `true` agar field bhejni hi hai (request) ya hamesha hoti hai (answer), `false` agar chhodi ja sakti hai;
- `words`: sirf type `word` ke liye, un words ki list jo wahan aa sakte hain.

`uses` mein do lists hain: purani request fields jo **hamara** program har call mein bhejta hai (saari `must` fields inme hain), aur purani answer fields jo wo padhta hai.

**List return karo jisme har farak ka ek dict ho**: `side`, `field`, `change` aur `breaks`. Ek field mein kai farak ho sakte hain. `change` ye hai:

- `added` ya `removed`: field sirf naye ya sirf purane version mein hai. Uske baare mein aur kuch mat likho;
- `type`: type badal gayi;
- `must`: `must` `false` se `true` hua; `may`: `true` se `false` hua;
- `words added`, `words removed`: dono type `word` hain, aur kam se kam ek word naya hai, ya hat gaya hai. Unke order ka koi matlab nahi.

**`breaks` `true` hai agar hamara program, bina badle, is ek change ki wajah se fail ho sakta hai:**

- Naya version call ko mana karta hai jab koi `must` field na bheji jaaye, ya jab use aisi field, type ya word mile jise wo nahi jaanta. `word` field mein hamara program purane words mein se **koi bhi** bhej sakta hai.
- Hamara program fail hota hai jab answer ki koi field jo wo padhta hai hat jaaye, ab chhodi ja sakti ho, uski type badal jaaye, ya usme aisa word aa sakta ho jo purani list mein nahi hai.
