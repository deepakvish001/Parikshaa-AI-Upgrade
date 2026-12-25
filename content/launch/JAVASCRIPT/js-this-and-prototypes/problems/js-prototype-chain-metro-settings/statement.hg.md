Ek metro line apni settings objects mein rakhti hai. Object 1 khud line hai, ek saadha `{}`. Station line se banta hai, gate station se, aur aise hi aage. Naya object apne parent ki har setting use karta hai, jab tak use apni na mil jaaye.

**Chaar functions likho.**

- `makeChild(parent)` ek naya khaali object deta hai jiska prototype `parent` hai.
- `find(obj, key)` `[steps, holders]` deta hai, ya `null` agar chain ke kisi object mein `key` nahi. `steps` batata hai ki sabse paas wala holder kitne link upar hai (`obj` khud ho to `0`). `holders` batata hai ki chain ke kitne objects mein `key` apni hai.
- `change(obj, key, d)` sabse paas wale holder mein hi value mein `d` jodta hai. Holder na ho to kuch nahi karta.
- `remove(obj, key)` `key` tabhi delete karta hai jab wo `obj` ki apni ho, aur tab `true` deta hai, warna `false`.

Sirf program ki rakhi settings ginti hain. `toString` jaise naam jo har JavaScript object mein pehle se hote hain, wo setting nahi hain jab tak program unhe set na kare.
