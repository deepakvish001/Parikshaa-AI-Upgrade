Ek hospital apne waiting patients ko ek array mein rakhta hai, unke aane ke order mein. Har patient ek object `{ name, ward, urgency, age }` hai: `name` aur `ward` lowercase strings hain, `urgency` aur `age` numbers. Alag alag counters ko wahi patients alag order mein chahiye.

**Function `sortBy(patients, keys)` likho.** `keys` pairs `[field, direction]` ka array hai, direction `"asc"` ya `"desc"` hoti hai. Unhi patient objects ka ek **naya array** return karo, pehle pair ke hisaab se ordered; jo wahan barabar hain wo doosre pair se, aur aise hi aage. Numbers ko numbers ki tarah compare karo, strings ko usual `<` order mein. Jo patients **har** diye gaye field mein barabar hain wo apne arrival order mein rehte hain, `desc` direction mein bhi. Koi pair na ho to order arrival wala hi hai.

**`patients` ko mat badlo.** Program tumhara function usi array par kai baar call karta hai, aur ant mein us array ko print karta hai.
